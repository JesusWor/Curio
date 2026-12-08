export const contarPalabras = (texto) => texto.split(/\s+/).filter(Boolean).length;

export const normalizar = (texto) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

const entidades = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

export const decodificar = (texto) =>
  texto
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (todo, nombre) => entidades[nombre.toLowerCase()] ?? todo);

/** Se queda con los párrafos de una página o fragmento HTML. */
export function textoDeHtml(html) {
  const limpio = html.replace(
    /<(script|style|nav|header|footer|aside|figure)\b[\s\S]*?<\/\1>/gi,
    ' ',
  );
  return [...limpio.matchAll(/<(p|h2|h3|li)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map(([, , dentro]) =>
      decodificar(dentro.replace(/<[^>]+>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter((parrafo) => contarPalabras(parrafo) > 8)
    .join('\n\n');
}

export function leerRss(xml) {
  const campo = (item, nombre) => {
    const valor = item.match(new RegExp(`<${nombre}\\b[^>]*>([\\s\\S]*?)</${nombre}>`))?.[1] ?? '';
    const cdata = valor.match(/<!\[CDATA\[([\s\S]*?)\]\]>/)?.[1];
    return (cdata ?? decodificar(valor)).trim();
  };
  return [...xml.matchAll(/<item\b[\s\S]*?<\/item>/g)].map(([item]) => ({
    title: decodificar(campo(item, 'title')),
    url: campo(item, 'link'),
    html: campo(item, 'content:encoded'),
  }));
}

/** Quita referencias y enlaces del final de un artículo de Wikipedia. */
export const cortarWikipedia = (texto) =>
  texto
    .split(
      /\n==\s*(?:Véase también|Referencias|Notas|Bibliografía|Enlaces externos|Fuentes)[^=]*==/i,
    )[0]
    .replace(/^=+\s*(.*?)\s*=+$/gm, '$1')
    .trim();

// Cifras de dos dígitos o más, sin separadores: 1,500, 1.500 y 1 500 cuentan como 1500.
const cifras = (texto) =>
  (texto.match(/\d[\d.,   ]*\d/g) ?? []).map((cifra) => cifra.replace(/\D/g, ''));

/**
 * Comprueba un fragmento sin usar IA: al menos una cita debe aparecer literal en la fuente y
 * todas sus cifras también. Así se descartan citas y números inventados.
 */
export function tieneRespaldo({ text, evidence }, fuente) {
  const base = ` ${normalizar(fuente)} `;
  const citas = evidence.map(normalizar).filter((cita) => contarPalabras(cita) >= 5);
  if (!citas.some((cita) => base.includes(` ${cita} `))) return false;
  // Un año escrito con letra esquivaría la comprobación de cifras.
  if (/\bmil (?:\w+cientos|quinientos)\b/i.test(text)) return false;
  const conocidas = new Set(cifras(fuente));
  return cifras(text).every((cifra) => conocidas.has(cifra));
}

export const proporcionTildes = (texto) =>
  (texto.match(/[áéíóúñü]/gi)?.length ?? 0) / Math.max(1, texto.match(/\p{L}/gu)?.length ?? 0);
