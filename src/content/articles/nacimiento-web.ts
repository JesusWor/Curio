import type { Article } from '../types';

export const nacimientoWeb: Article = {
  id: 'nacimiento-web',
  categoryId: 'technology',
  title: 'La web que se regaló al mundo',
  subtitle: 'Un problema de oficina en el CERN y la decisión que cambió internet',
  eventDate: '30 de abril de 1993',
  minutes: 5,
  reviewed: false,
  intro:
    'En un laboratorio de física cerca de Ginebra había una computadora con una etiqueta escrita a mano, en tinta roja, que pedía no apagarla. No era una exageración: si alguien la desconectaba, desaparecía toda la World Wide Web. Era el único servidor que existía. Pocos años después había miles, y la razón no fue solo técnica. Alguien decidió no cobrar.',
  sections: [
    {
      title: 'Internet no es la web',
      body: `Conviene empezar por una confusión muy común. Internet es la infraestructura: los cables, las antenas y las reglas que permiten que millones de computadoras intercambien datos. Sus orígenes están en redes de investigación de finales de los años sesenta. La web es un servicio que funciona encima de esa red, igual que el correo electrónico. Internet es la carretera; la web es uno de los vehículos que circulan por ella.

A finales de los ochenta, la carretera ya existía, pero usarla era difícil. Para consultar un documento en otra computadora había que saber en qué máquina estaba, conectarse con el programa adecuado y conocer sus comandos. No había enlaces, ni buscadores, ni páginas.`,
    },
    {
      title: 'Un problema de oficina',
      body: `El CERN, el laboratorio europeo de física de partículas, reunía a miles de científicos de muchos países. Cada equipo llegaba con sus propias computadoras, sus formatos y su manera de guardar información. Cuando alguien terminaba su estancia y volvía a su universidad, parte de lo que sabía se iba con él.

En marzo de 1989, el británico Tim Berners-Lee propuso una solución: un sistema de documentos conectados por enlaces que se pudieran consultar desde cualquier máquina. En mayo de 1990 presentó una segunda versión y, en noviembre, junto con el ingeniero belga Robert Cailliau, la convirtió en una propuesta formal.

La idea combinaba dos cosas que ya existían. Una era internet. La otra, el hipertexto, es decir, textos con enlaces que llevan a otros textos. La novedad estaba en unirlas con tres piezas sencillas que seguimos usando: un lenguaje para escribir páginas, HTML; una forma de pedirlas y enviarlas, HTTP; y una dirección única para cada documento, la URL.`,
    },
    {
      title: 'La primera página',
      body: `A finales de 1990 ya funcionaban en el CERN el primer servidor y el primer navegador, que Berners-Lee desarrolló en una computadora NeXT. La primera página de la historia no tenía imágenes ni colores: explicaba qué era el proyecto y servía como índice de los demás servidores conforme iban apareciendo.

Había un obstáculo. Aquel navegador solo corría en máquinas NeXT, que muy poca gente tenía. La solución vino de Nicola Pellow, una estudiante que hacía prácticas en el laboratorio. Ella programó un navegador mucho más simple, de puro texto, capaz de funcionar en casi cualquier computadora. Sin ese paso, la web se habría quedado como la curiosidad de unos cuantos.

En agosto de 1991, el proyecto se anunció en foros de internet. En diciembre de ese año se encendió el primer servidor web de Estados Unidos, en el acelerador lineal de Stanford. Otros programadores empezaron a crear navegadores por su cuenta: un equipo de estudiantes finlandeses hizo Erwise; Pei Wei, Viola. A principios de 1993, un centro de supercómputo de la Universidad de Illinois lanzó Mosaic, que llegó pronto a PC y Mac y volvió la web accesible para quienes no eran especialistas.`,
    },
    {
      title: 'La decisión de no cobrar',
      body: `El 30 de abril de 1993, el CERN puso a disposición de cualquiera, sin pago de regalías, el software de la World Wide Web. Cualquier persona podía usarlo, copiarlo, modificarlo o construir un negocio sobre él sin pedir permiso.

Hoy parece natural, pero no lo era. En esa época había otros sistemas parecidos, y el más popular se llamaba Gopher, de la Universidad de Minnesota. A principios de 1993, la universidad anunció que cobraría licencias por el uso comercial de su servidor. Muchos programadores se alejaron. Los historiadores discuten cuánto pesó ese anuncio frente a otras ventajas de la web, como la posibilidad de mezclar texto e imágenes, pero el contraste resultó evidente: una opción era incierta, la otra era libre.

El crecimiento fue explosivo. A finales de 1993 se conocían poco más de quinientos servidores web y la web representaba alrededor del uno por ciento del tráfico de internet. Al terminar 1994 ya había unos diez mil servidores, dos mil de ellos comerciales, y cerca de diez millones de usuarios.

Ese año, Berners-Lee se mudó al MIT y fundó el World Wide Web Consortium, o W3C, la organización que hasta hoy coordina los estándares abiertos para que una página funcione igual sin importar quién fabricó el navegador.`,
    },
  ],
  facts: [
    'El primer congreso internacional de la web, en mayo de 1994, reunió a 380 personas en el CERN. Se le recuerda como el Woodstock de la web.',
    'La web se inventó para que los físicos no perdieran documentos. No estaba en los planes de nadie que sirviera para comprar, ver videos o conocer gente.',
    'El primer navegador también era editor: Berners-Lee imaginaba que todos escribirían páginas, no solo las leerían.',
  ],
  conclusion:
    'Es fácil contar esta historia como el relato de un genio solitario. En realidad participaron un ingeniero belga que ayudó a convencer a los jefes, una estudiante que la llevó a todas las computadoras, programadores de varios países y una institución pública que eligió compartir. La web no se impuso por ser la más avanzada, sino por ser la que cualquiera podía hacer suya.',
  sources: [
    {
      name: 'Minnesota Computing History: Gopher Protocol',
      url: 'https://mncomputinghistory.com/gopher-protocol/',
    },
    {
      name: 'CERN: A short history of the Web',
      url: 'https://home.cern/science/computing/birth-web/short-history-web',
    },
  ],
};
