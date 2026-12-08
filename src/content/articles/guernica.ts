import type { Article } from '../types';

export const guernica: Article = {
  id: 'guernica',
  categoryId: 'art',
  title: 'Guernica, el cuadro que esperó a la democracia',
  subtitle: 'Cómo Picasso pintó el horror y por qué tardó 44 años en llegar a España',
  eventDate: '1937',
  minutes: 5,
  reviewed: false,
  intro:
    'Mide casi ocho metros de largo, no tiene un solo color vivo y en él no aparecen aviones, bombas ni soldados enemigos. Aun así, Guernica es quizá la imagen más conocida que se ha pintado contra la guerra. Su historia es también la de un viaje: un cuadro español que se negó a pisar España mientras no hubiera libertad.',
  sections: [
    {
      title: 'Un encargo sin tema',
      body: `A principios de 1937, España llevaba meses en guerra civil. El gobierno de la República, que se defendía de la sublevación encabezada por Francisco Franco, iba a participar en la Exposición Internacional de París y quería mostrar al mundo lo que estaba en juego. Le pidió a Pablo Picasso, el artista español más famoso del momento, un mural para su pabellón.

Picasso dudó. Vivía en París desde hacía décadas, rara vez trataba temas políticos de manera directa y no le gustaban los encargos. Pasaron los meses y seguía sin encontrar un tema.

El tema llegó el 26 de abril. Ese día, aviones de la Legión Cóndor, una unidad de la fuerza aérea de la Alemania nazi enviada en apoyo de Franco, bombardearon junto con aparatos italianos la villa vasca de Guernica. La población civil quedó bajo las bombas y buena parte del pueblo ardió. Picasso se enteró en París por los periódicos, entre ellos L'Humanité, que publicaron crónicas y fotografías de la destrucción. El primero de mayo ya estaba haciendo bocetos.`,
    },
    {
      title: 'Cinco semanas de trabajo',
      body: `Según los datos del Museo Reina Sofía, la obra se realizó entre el 1 de mayo y el 4 de junio de 1937. Son poco más de cinco semanas para un lienzo al óleo de 3.49 por 7.77 metros. La fotógrafa Dora Maar, entonces pareja del artista, retrató el avance del cuadro, y gracias a esas imágenes sabemos cuánto cambió: hubo figuras que se movieron, se borraron o se transformaron por completo.

La paleta de negros, blancos y grises suele relacionarse con las fotografías de prensa por las que Picasso conoció la noticia. También elimina distracciones: no hay sangre roja ni fuego naranja, solo formas rotas que chocan entre sí.`,
    },
    {
      title: 'Cómo mirar el cuadro',
      body: `A la izquierda, una madre grita con su hijo muerto en brazos. Sobre ella hay un toro inmóvil. En el centro agoniza un caballo herido. En el suelo yace un guerrero despedazado que aún sostiene una espada rota, y junto a su mano brota una pequeña flor. A la derecha, una figura levanta los brazos entre lo que parecen llamas. Desde una ventana, una mujer asoma con una lámpara, como si quisiera iluminar lo que nadie quiere ver. Arriba, un foco eléctrico con forma de ojo lo preside todo.

¿Qué significa cada cosa? Aquí conviene separar los hechos de las interpretaciones. El toro se ha leído como la brutalidad, como el fascismo y como la propia España; el caballo, como el pueblo. Son lecturas posibles, pero Picasso evitó fijar un significado único. Muchos de esos símbolos ya aparecían en su obra: el toro, el caballo y la figura con una luz están en su grabado Minotauromaquia, de 1935.

También dialoga con el pasado. El museo señala ecos de Rubens, Goya y Delacroix. Como en las pinturas antiguas, la composición se ordena en un gran triángulo central. Y al no mostrar al agresor, ni el lugar, ni la fecha, la escena deja de ser un solo bombardeo y se vuelve cualquier bombardeo.`,
    },
    {
      title: 'Un exilio de 44 años',
      body: `Tras la exposición de París, el cuadro viajó por Europa y luego a Estados Unidos. En 1939, Franco ganó la guerra civil y pocos meses después estalló la Segunda Guerra Mundial. La obra quedó resguardada en el Museo de Arte Moderno de Nueva York, el MoMA. En 1958, Picasso amplió el préstamo por tiempo indefinido con una condición: el cuadro iría a España cuando se restableciera la democracia.

Picasso murió en 1973 y Franco en 1975. Ninguno de los dos vio el desenlace. La negociación fue larga, y en ella pesó un documento: la prueba de que el gobierno republicano le había pagado 150,000 francos al artista en 1937, de modo que la obra pertenecía al Estado español.

El 10 de septiembre de 1981, Guernica aterrizó en Madrid. Era la primera vez que estaba en España. Se instaló en el Casón del Buen Retiro, junto al Museo del Prado, y en 1992 pasó al Museo Reina Sofía, donde sigue hoy.`,
    },
  ],
  facts: [
    'Suele decirse que Guernica "regresó" a España en 1981. En realidad llegó por primera vez: se pintó en París.',
    'Mientras Picasso trabajaba en el mural, el bando franquista negaba el bombardeo y culpaba a los propios vascos de haber incendiado el pueblo.',
    'El cuadro mide 3.49 metros de alto: casi el doble que una persona adulta de pie.',
  ],
  conclusion:
    'Guernica no detuvo ninguna guerra, y su bando perdió la suya. Pero logró que el nombre de un pueblo pequeño se volviera universal. Desde 1937 la imagen reaparece cada vez que una ciudad es bombardeada, en carteles, en marchas y en murales. Quizá sea ese su verdadero poder: recordarnos que, vista desde abajo, la guerra siempre se parece.',
  sources: [
    {
      name: 'Museo Reina Sofía: ficha de Guernica',
      url: 'https://www.museoreinasofia.es/en/collection/artwork/guernica-0',
    },
    {
      name: 'Museo Reina Sofía: Repensar Guernica (archivo documental)',
      url: 'https://guernica.museoreinasofia.es/en',
    },
    {
      name: 'Universidad Complutense de Madrid: Cuando el Guernica llegó a España',
      url: 'https://www.ucm.es/periodismo-comunicacion-global/textos/438137',
    },
  ],
};
