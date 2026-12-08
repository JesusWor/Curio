// Modelos del nivel gratuito, en orden de preferencia. Si uno agota su cuota se usa el siguiente.
const MODELOS = (process.env.GEMINI_MODELS || 'gemini-3.8-flash,gemini-3.5-flash-lite').split(',');
const PAUSA = Number(process.env.GEMINI_PAUSA_MS ?? 13_000); // El nivel gratuito limita por minuto.

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const agotados = new Set();

/** Error que hace inútil seguir con los demás temas. */
export class ErrorFatal extends Error {}

export async function pedirJson(prompt, schema, { ligero = false } = {}) {
  const modelos = (ligero ? [...MODELOS].reverse() : MODELOS).filter((m) => !agotados.has(m));
  if (!modelos.length) throw new ErrorFatal('Se agotó la cuota gratuita de hoy');
  let ultimo = '';
  for (const modelo of modelos) {
    for (let intento = 0; intento < 3; intento++) {
      // Cada reintento espera más: las saturaciones de Gemini suelen durar uno o dos minutos.
      await esperar(PAUSA * (1 + 3 * intento));
      const respuesta = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': process.env.GEMINI_API_KEY,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json', responseJsonSchema: schema },
          }),
          signal: AbortSignal.timeout(180_000),
        },
      ).catch((error) => ({ ok: false, status: 0, text: async () => String(error) }));

      if (respuesta.ok) {
        const datos = await respuesta.json();
        const texto = (datos.candidates?.[0]?.content?.parts ?? [])
          .filter((parte) => !parte.thought)
          .map((parte) => parte.text ?? '')
          .join('');
        try {
          const resultado = JSON.parse(texto);
          console.log(`  (${modelo})`);
          return resultado;
        } catch {
          ultimo = `${modelo}: respuesta que no es JSON`;
          continue;
        }
      }
      ultimo = `${modelo}: ${respuesta.status} ${(await respuesta.text()).slice(0, 200)}`;
      if (respuesta.status === 401 || respuesta.status === 403 || /api key/i.test(ultimo)) {
        throw new ErrorFatal(`Gemini rechazó la clave. Revisa GEMINI_API_KEY. ${ultimo}`);
      }
      if (respuesta.status === 400) break;
      if (respuesta.status === 404) break;
      if (respuesta.status === 429 && intento === 1) agotados.add(modelo);
    }
  }
  throw new Error(ultimo);
}
