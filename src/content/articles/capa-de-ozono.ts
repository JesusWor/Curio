import type { Article } from '../types';

export const capaDeOzono: Article = {
  id: 'capa-de-ozono',
  categoryId: 'environment',
  title: 'El día que el mundo se puso de acuerdo',
  subtitle: 'La capa de ozono, un químico mexicano y el tratado que sí funcionó',
  eventDate: '16 de septiembre de 1987',
  minutes: 5,
  reviewed: false,
  intro:
    'En los años ochenta, la humanidad descubrió que estaba abriendo un agujero en el escudo que protege la vida en la Tierra. Lo causaban productos tan cotidianos como un refrigerador o un desodorante en aerosol. Lo que pasó después es poco común en la historia ambiental: los gobiernos escucharon a la ciencia, actuaron juntos y el problema empezó a corregirse.',
  sections: [
    {
      title: 'Un filtro invisible',
      body: `El ozono es una molécula formada por tres átomos de oxígeno. A nivel del suelo es un contaminante dañino, pero entre los 15 y los 50 kilómetros de altura forma una capa que absorbe gran parte de la radiación ultravioleta del Sol. Sin ella, los animales y las plantas no podrían vivir en tierra firme.

Es un escudo sorprendentemente delgado. El ozono está tan disperso que, si se pudiera reunir todo al nivel del mar, con la presión que hay aquí abajo, formaría una película de apenas unos tres milímetros. Cuando esa protección disminuye, llega más radiación ultravioleta a la superficie, y con ella aumentan el cáncer de piel, las cataratas y los daños a los cultivos.`,
    },
    {
      title: 'Los gases perfectos',
      body: `Los clorofluorocarbonos, conocidos como CFC, parecían un triunfo de la química. No eran tóxicos, no ardían y casi no reaccionaban con nada. Se usaban para enfriar refrigeradores, impulsar aerosoles y fabricar espumas plásticas. Precisamente por ser tan estables se consideraban inofensivos para el ambiente.

En 1974, el químico mexicano Mario Molina y su colega estadounidense Sherwood Rowland se hicieron una pregunta que casi nadie se había hecho: si estos gases no se destruyen aquí abajo, ¿a dónde van? Su respuesta, publicada en la revista Nature, fue inquietante. Los CFC suben poco a poco hasta la estratosfera, donde la radiación ultravioleta los rompe y libera átomos de cloro. Cada átomo de cloro destruye una molécula de ozono, queda libre y vuelve a empezar, una y otra vez. No se gasta en el proceso: es un catalizador.

Molina y Rowland calcularon que, si se seguían usando al mismo ritmo, la capa de ozono perdería varios puntos porcentuales en unas décadas. La advertencia causó gran atención y también un rechazo intenso de parte de la industria, que tenía mucho que perder y señalaba que se trataba de un cálculo, no de una observación.`,
    },
    {
      title: 'La sorpresa de la Antártida',
      body: `La observación llegó en 1985, y fue peor que la predicción. Un equipo británico encabezado por Joseph Farman informó que, cada primavera, el ozono sobre la Antártida caía de forma drástica. No se trataba de unos cuantos puntos porcentuales dentro de varias décadas: era una pérdida enorme y ya estaba ocurriendo.

¿Por qué justo ahí, donde casi nadie usaba aerosoles? En el invierno antártico el frío es tan extremo que se forman nubes en la estratosfera. Sobre las partículas de esas nubes ocurren reacciones químicas que preparan al cloro para atacar. Cuando vuelve el sol, en primavera, la destrucción se dispara. El lugar más afectado era uno de los más alejados de la fuente del problema.`,
    },
    {
      title: 'Montreal, 1987',
      body: `Apenas dos años después del hallazgo, en septiembre de 1987, se firmó el Protocolo de Montreal, que hoy regula cerca de cien sustancias que dañan el ozono. Varias decisiones explican su éxito. Se actuó antes de tener certeza absoluta. El acuerdo podía endurecerse conforme avanzara la ciencia, y así se hizo varias veces. Y los países en desarrollo tuvieron plazos más largos y un fondo para ayudarles a cambiar de tecnología.

En 1995, Molina, Rowland y el neerlandés Paul Crutzen, que había estudiado el papel de los óxidos de nitrógeno, recibieron el Premio Nobel de Química. Molina fue el primer mexicano en recibir un Nobel de ciencias.

Los resultados se pueden medir. Según un panel científico respaldado por la ONU que presentó su informe en 2023, se ha eliminado cerca del 99 por ciento de las sustancias prohibidas. Si se mantienen las políticas actuales, la capa volverá a sus valores de 1980 hacia 2040 en la mayor parte del mundo, hacia 2045 sobre el Ártico y alrededor de 2066 sobre la Antártida. La espera es larga porque los CFC que ya emitimos tardan décadas en desaparecer.

Hubo además un beneficio inesperado. Los CFC también son potentes gases de efecto invernadero, así que eliminarlos ayudó a evitar un calentamiento estimado en 0.5 grados. Sus sustitutos, los HFC, no dañan el ozono pero sí calientan el planeta. Por eso en 2016 se aprobó la Enmienda de Kigali para reducirlos.`,
    },
  ],
  facts: [
    'El mismo gas es enemigo o aliado según la altura: el ozono cercano al suelo daña los pulmones, el de la estratosfera nos protege.',
    'El tamaño del agujero cambia de un año a otro por el clima. Por eso un año malo no significa que la recuperación se haya detenido.',
    'El 16 de septiembre, además de la Independencia de México, se celebra el Día Internacional de la Preservación de la Capa de Ozono.',
  ],
  conclusion:
    'La capa de ozono no se ha recuperado por completo, y frenar el cambio climático es mucho más complicado, porque los combustibles fósiles sostienen casi toda la economía. Pero esta historia desmiente la idea de que los problemas globales no tienen solución. Alguien hizo una buena pregunta, otros midieron, y los países decidieron no esperar.',
  sources: [
    {
      name: 'NASA Ozone Watch: What is a Dobson Unit?',
      url: 'https://ozonewatch.gsfc.nasa.gov/facts/dobson_SH.html',
    },
    {
      name: 'Premio Nobel de Química 1995: comunicado de prensa',
      url: 'https://www.nobelprize.org/prizes/chemistry/1995/press-release/',
    },
    {
      name: 'Noticias ONU: la recuperación de la capa de ozono va por buen camino (2023)',
      url: 'https://news.un.org/en/story/2023/01/1132277',
    },
  ],
};
