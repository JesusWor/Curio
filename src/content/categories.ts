import type { SymbolViewProps } from 'expo-symbols';

export type IconName = Exclude<SymbolViewProps['name'], string>;

export type Category = {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  gradient: [string, string];
};

const category = (
  id: string,
  name: string,
  description: string,
  ios: IconName['ios'],
  web: IconName['web'],
  gradient: [string, string],
): Category => ({ id, name, description, icon: { ios, web }, gradient });

export const categories: Category[] = [
  category(
    'events',
    'Grandes acontecimientos',
    'Momentos que cambiaron el rumbo',
    'flag.fill',
    'flag',
    ['#B4436C', '#5B2A86'],
  ),
  category('technology', 'Tecnología', 'Cómo llegamos hasta aquí', 'cpu', 'memory', [
    '#3D5AF1',
    '#0E8FB0',
  ]),
  category(
    'feminism',
    'Feminismo e igualdad',
    'Luchas, ideas y protagonistas',
    'person.2.fill',
    'group',
    ['#7B3FE4', '#B83280'],
  ),
  category('environment', 'Medio ambiente', 'El impacto de lo que hacemos', 'leaf.fill', 'eco', [
    '#12805C',
    '#1B6FA8',
  ]),
  category(
    'art',
    'Historia del arte',
    'Obras y artistas para mirar mejor',
    'paintpalette.fill',
    'palette',
    ['#B5482F', '#7A2E5D'],
  ),
  category(
    'world-history',
    'Historia universal',
    'Civilizaciones y cambios',
    'building.columns.fill',
    'account_balance',
    ['#8A5A2B', '#5A3E85'],
  ),
  category('latam-history', 'México y Latinoamérica', 'Nuestra historia', 'map.fill', 'map', [
    '#1C7C54',
    '#A23B3B',
  ]),
  category('science', 'Ciencia', 'Cómo funciona el mundo', 'atom', 'science', [
    '#2563A8',
    '#5B3FC4',
  ]),
  category('geography', 'Geografía', 'Lugares y territorios', 'globe.americas.fill', 'public', [
    '#1F7A8C',
    '#2F5D3A',
  ]),
  category('philosophy', 'Filosofía', 'Preguntas que perduran', 'lightbulb.fill', 'lightbulb', [
    '#5C4D7D',
    '#8A4F7D',
  ]),
  category(
    'psychology',
    'Psicología',
    'La mente y la conducta',
    'brain.head.profile',
    'psychology',
    ['#A23E72', '#4A4E9C'],
  ),
  category(
    'economics',
    'Economía',
    'Dinero, trabajo y decisiones',
    'chart.line.uptrend.xyaxis',
    'trending_up',
    ['#2C6E49', '#31588A'],
  ),
  category('society', 'Cultura y sociedad', 'Cómo vivimos juntos', 'person.3.fill', 'groups', [
    '#A8503A',
    '#7A3E8E',
  ]),
  category(
    'astronomy',
    'Astronomía',
    'Planetas, estrellas y más allá',
    'moon.stars.fill',
    'nights_stay',
    ['#283593', '#6A3FA0'],
  ),
  category(
    'inventions',
    'Inventos',
    'Ideas que se volvieron cosas',
    'gearshape.2.fill',
    'settings',
    ['#546A7B', '#3D4E9E'],
  ),
];

export const findCategory = (id: string) =>
  categories.find((item) => item.id === id) ?? categories[0];
