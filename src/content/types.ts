export type Article = {
  id: string;
  categoryId: string;
  title: string;
  subtitle: string;
  eventDate?: string;
  minutes: number;
  /** Fecha de publicación, en formato ISO. Las lecturas incluidas en la app no la tienen. */
  date?: string;
  /** true si la redactó una IA a partir de sus fuentes. */
  generated?: boolean;
  /** Solo en las lecturas incluidas: false hasta que una persona la revise. */
  reviewed?: boolean;
  intro: string;
  /** Los párrafos de `body` se separan con una línea en blanco. */
  sections: { title: string; body: string }[];
  facts: string[];
  conclusion: string;
  sources: { name: string; url: string }[];
};

/** Lo necesario para mostrar una lectura en una lista sin haberla descargado. */
export type ArticleMeta = Pick<
  Article,
  'id' | 'categoryId' | 'title' | 'subtitle' | 'minutes' | 'date'
>;
