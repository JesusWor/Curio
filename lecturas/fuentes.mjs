// De dónde sale cada tema. Cada ejecución elige un origen al azar y, si falla, prueba los demás.
const wiki = (...queries) => queries.map((query) => ({ type: 'wikipedia', query }));
const sinc = (section) => ({
  type: 'rss',
  url: `https://www.agenciasinc.es/feed/${section}`,
  host: 'www.agenciasinc.es',
  name: 'Agencia SINC (CC BY 4.0)',
});
const jpl = {
  type: 'rss',
  url: 'https://www.jpl.nasa.gov/feeds/news/',
  host: 'www.jpl.nasa.gov',
  name: 'NASA, Laboratorio de Propulsión a Chorro',
};

export const temas = {
  events: wiki(
    'articletopic:history revolución',
    'articletopic:history tratado',
    'articletopic:history batalla',
  ),
  technology: [sinc('Tecnologia'), ...wiki('articletopic:technology -articletopic:video-games')],
  feminism: wiki(
    'articletopic:women feminismo',
    'articletopic:women científica',
    'articletopic:women sufragio',
    'articletopic:women escritora',
  ),
  environment: [sinc('Tierra'), ...wiki('articletopic:earth-and-environment')],
  art: wiki('articletopic:visual-arts', 'articletopic:architecture'),
  'world-history': wiki(
    'articletopic:history imperio',
    'articletopic:history antigua',
    'articletopic:history medieval',
  ),
  'latam-history': wiki(
    'articletopic:history México',
    'articletopic:history Perú',
    'articletopic:history Argentina',
    'articletopic:history Nueva España',
  ),
  science: [sinc('Ciencia'), ...wiki('articletopic:physics|chemistry', 'articletopic:biology')],
  geography: wiki('articletopic:geographical', 'geografía parque nacional', 'geografía isla'),
  philosophy: wiki('articletopic:philosophy-and-religion filosofía', 'filosofía pensamiento'),
  psychology: wiki('psicología', 'cerebro conducta', 'trastorno mental historia'),
  economics: wiki('articletopic:business-and-economics', 'economía comercio historia'),
  society: [sinc('Sociedad'), ...wiki('articletopic:society', 'cultura tradición')],
  astronomy: [jpl, ...wiki('articletopic:space')],
  inventions: wiki('invento patente', 'articletopic:engineering', 'invención historia'),
};
