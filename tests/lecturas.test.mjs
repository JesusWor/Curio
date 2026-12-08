import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

process.env.FEED_DIR = await mkdtemp(path.join(tmpdir(), 'curio-'));
process.env.GEMINI_API_KEY = 'prueba';
process.env.GEMINI_PAUSA_MS = '0';

const { tieneRespaldo, leerRss, textoDeHtml, cortarWikipedia } =
  await import('../lecturas/util.mjs');
const { main } = await import('../lecturas/generar.mjs');

const fuente = 'La torre se inauguró en 1889 y costó 1,500,000 francos según el registro oficial.';
const cita = 'La torre se inauguró en 1889';

test('acepta un fragmento con cita literal y cifras de la fuente', () => {
  assert.ok(
    tieneRespaldo({ text: 'Abrió en 1889 y costó 1 500 000 francos.', evidence: [cita] }, fuente),
  );
});
test('rechaza cifras, citas inventadas o sin cita', () => {
  assert.ok(!tieneRespaldo({ text: 'Abrió en 1890.', evidence: [cita] }, fuente));
  assert.ok(
    !tieneRespaldo({ text: 'Abrió.', evidence: ['La torre cerró para siempre ese año'] }, fuente),
  );
  assert.ok(!tieneRespaldo({ text: 'Abrió.', evidence: [] }, fuente));
  assert.ok(
    !tieneRespaldo({ text: 'Abrió en mil ochocientos noventa.', evidence: [cita] }, fuente),
  );
});
test('lee RSS con CDATA y con HTML escapado', () => {
  const [a, b] = leerRss(
    '<rss><item><title><![CDATA[Uno & dos]]></title><link>https://x.mx/1</link></item>' +
      '<item><title>T</title><link>https://x.mx/2</link><content:encoded>&lt;p&gt;Hola&lt;/p&gt;</content:encoded></item></rss>',
  );
  assert.equal(a.title, 'Uno & dos');
  assert.equal(b.html, '<p>Hola</p>');
});
test('limpia HTML y referencias de Wikipedia', () => {
  const largo = 'uno dos tres cuatro cinco seis siete ocho nueve diez';
  assert.equal(
    textoDeHtml(`<nav><p>${largo}</p></nav><script>x</script><p><b>${largo}</b></p>`),
    largo,
  );
  assert.equal(
    cortarWikipedia('Inicio\n\n\n== Historia ==\nAlgo\n\n\n== Referencias ==\nNo'),
    'Inicio\n\n\nHistoria\nAlgo',
  );
});

// Flujo completo con internet y la IA simulados.
const frase = (i) =>
  `En la jornada ${i + 100} los habitantes reunieron piedras para levantar la muralla del puerto.`;
const texto = Array.from({ length: 90 }, (_, i) => frase(i)).join('\n');
const parrafo = (i) => ({
  text: `${frase(i)} ${'La población participó en la construcción común. '.repeat(14)}`,
  evidence: [frase(i)],
});
const lectura = (extra = {}) => ({
  suitable: true,
  title: 'La muralla',
  subtitle: 'Una obra común',
  eventDate: '',
  intro: parrafo(0),
  sections: [1, 2, 3].map((s) => ({ title: `S${s}`, paragraphs: [parrafo(s), parrafo(s + 10)] })),
  facts: [parrafo(20)],
  conclusion: 'Fue una obra de todos.',
  ...extra,
});
const json = (datos, status = 200) => new Response(JSON.stringify(datos), { status });
const gemini = (datos) =>
  json({ candidates: [{ content: { parts: [{ text: JSON.stringify(datos) }] } }] });

function simular(respuestaIA) {
  let pagina = 0;
  globalThis.fetch = async (url, opciones) => {
    const u = new URL(url);
    if (u.host === 'es.wikipedia.org') {
      return json({
        query: { pages: [{ title: `Muralla ${pagina++} ${Math.random()}`, extract: texto }] },
      });
    }
    if (u.host === 'generativelanguage.googleapis.com') {
      const body = JSON.parse(opciones.body);
      const respuesta = respuestaIA(body, u);
      const pideTitulos = body.contents[0].parts[0].text.includes('Propón 12 títulos');
      return pideTitulos && respuesta.ok ? gemini({ titles: ['A', 'B', 'C'] }) : respuesta;
    }
    return new Response('caído', { status: 503 });
  };
}
const esRevision = (body) => body.contents[0].parts[0].text.startsWith('Eres verificador');
const leerIndice = async () =>
  JSON.parse(
    await readFile(path.join(process.env.FEED_DIR, 'index.json'), 'utf8').catch(() => '[]'),
  );

test('descarta lecturas con párrafos inventados y avisa del fallo', async () => {
  const mala = {
    text: 'Murieron 9999 personas.',
    evidence: ['esta frase nunca apareció en la fuente'],
  };
  simular((body) =>
    gemini(
      esRevision(body)
        ? { onTopic: true, unsupported: [] }
        : lectura({ sections: [{ title: 'S', paragraphs: [mala, mala] }] }),
    ),
  );
  await main();
  assert.equal((await leerIndice()).length, 0);
  assert.equal(process.exitCode, 1);
  process.exitCode = 0;
});
test('descarta textos sin tildes y los que no son del tema', async () => {
  const sinTildes = [1, 2].map((i) => ({
    text: frase(i)
      .normalize('NFD')
      .replace(/[^ -~]/g, ''),
    evidence: [frase(i)],
  }));
  let turno = 0;
  simular((body) =>
    gemini(
      esRevision(body)
        ? { onTopic: true, unsupported: [] }
        : lectura(
            turno++ % 2
              ? { suitable: false }
              : { sections: [{ title: 'S', paragraphs: sinTildes }] },
          ),
    ),
  );
  await main();
  assert.equal((await leerIndice()).length, 0);
  const registro = await readFile(path.join(process.env.FEED_DIR, 'registro.txt'), 'utf8');
  assert.match(registro, /sin tildes/);
  assert.match(registro, /no es adecuada/);
  process.exitCode = 0;
});
test('descarta lo que el verificador considera ajeno al tema', async () => {
  simular((body) => gemini(esRevision(body) ? { onTopic: false, unsupported: [] } : lectura()));
  await main();
  assert.equal((await leerIndice()).length, 0);
  process.exitCode = 0;
});
test('una clave inválida detiene todo de inmediato', async () => {
  let llamadas = 0;
  simular(() => (llamadas++, json({ error: { message: 'API key not valid' } }, 400)));
  await main();
  assert.equal(llamadas, 1);
  process.exitCode = 0;
});
test('publica una lectura por tema, usa el otro modelo si se agota la cuota y quita lo no respaldado', async () => {
  simular((body, url) => {
    if (url.pathname.includes('3.8')) return json({ error: 'cuota' }, 429);
    return gemini(esRevision(body) ? { onTopic: true, unsupported: [2] } : lectura());
  });
  await main();
  const indice = await leerIndice();
  assert.equal(indice.length, 15);
  assert.equal(new Set(indice.map((item) => item.categoryId)).size, 15);
  const archivo = JSON.parse(
    await readFile(path.join(process.env.FEED_DIR, 'articles', `${indice[0].id}.json`), 'utf8'),
  );
  assert.ok(!archivo.sections[0].body.includes('jornada 111'));
  assert.ok(archivo.sections[0].body.includes('jornada 101'));
});
test('repetir el mismo día no duplica', async () => {
  await main();
  assert.equal((await leerIndice()).length, 15);
  assert.equal((await readdir(path.join(process.env.FEED_DIR, 'articles'))).length, 15);
});
