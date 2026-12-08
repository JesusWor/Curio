// De dónde sale cada tema. Primero se prueban las agencias (rss); si no hay nada, Wikipedia.
const sinc = (section) => ({
  url: `https://www.agenciasinc.es/feed/${section}`,
  host: 'www.agenciasinc.es',
  name: 'Agencia SINC (CC BY 4.0)',
});
const jpl = {
  url: 'https://www.jpl.nasa.gov/feeds/news/',
  host: 'www.jpl.nasa.gov',
  name: 'NASA, Laboratorio de Propulsión a Chorro',
};

// `enfoque` define qué pertenece al tema: guía la búsqueda y descarta lo que no corresponde.
export const temas = {
  events: {
    nombre: 'Grandes acontecimientos',
    enfoque:
      'sucesos concretos que cambiaron la historia: revoluciones, tratados, catástrofes, descubrimientos',
  },
  technology: {
    nombre: 'Tecnología',
    enfoque:
      'historia y funcionamiento de la informática, internet, la electrónica, los transportes o la energía, y sus protagonistas',
    rss: sinc('Tecnologia'),
  },
  feminism: {
    nombre: 'Feminismo e igualdad',
    enfoque:
      'movimientos, ideas, leyes y protagonistas de la lucha por los derechos de las mujeres',
  },
  environment: {
    nombre: 'Medio ambiente',
    enfoque:
      'ecosistemas, cambio climático, contaminación, conservación e impacto de la actividad humana',
    rss: sinc('Tierra'),
  },
  art: {
    nombre: 'Historia del arte',
    enfoque: 'pinturas, esculturas, arquitectura, movimientos artísticos y artistas plásticos',
  },
  'world-history': {
    nombre: 'Historia universal',
    enfoque: 'civilizaciones, imperios, periodos y personajes de África, Asia, Europa u Oceanía',
  },
  'latam-history': {
    nombre: 'Historia de México y Latinoamérica',
    enfoque:
      'culturas prehispánicas, virreinato, independencias, revoluciones y personajes de la región',
  },
  science: {
    nombre: 'Ciencia',
    enfoque:
      'fenómenos, teorías y descubrimientos de la física, la química, la biología o la medicina',
    rss: sinc('Ciencia'),
  },
  geography: {
    nombre: 'Geografía',
    enfoque:
      'ríos, desiertos, montañas, océanos, volcanes, fronteras y fenómenos del territorio de importancia mundial',
  },
  philosophy: {
    nombre: 'Filosofía',
    enfoque:
      'corrientes, problemas, conceptos, obras y pensadores de la filosofía de cualquier cultura',
  },
  psychology: {
    nombre: 'Psicología',
    enfoque: 'experimentos, teorías, sesgos, emociones, memoria y figuras de la psicología',
  },
  economics: {
    nombre: 'Economía',
    enfoque: 'conceptos, crisis, teorías, instituciones y episodios de la historia económica',
  },
  society: {
    nombre: 'Cultura y sociedad',
    enfoque:
      'lenguas, tradiciones, religiones, alimentación, escritura y costumbres de los pueblos',
  },
  astronomy: {
    nombre: 'Astronomía',
    enfoque: 'planetas, estrellas, galaxias, cosmología, telescopios y exploración espacial',
    rss: jpl,
  },
  inventions: {
    nombre: 'Inventos',
    enfoque:
      'inventos y descubrimientos concretos que cambiaron la vida cotidiana, y cómo surgieron',
  },
};
