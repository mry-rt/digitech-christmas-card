// "shape" is the name of a shape registered in src/scene/shapes/index.js.
export const STORY = [
  { id: 'start', shape: 'cursor', text: 'Llegamos sin saber muy bien dónde nos metíamos.' },
  { id: 'questions', shape: 'question', text: 'Preguntamos. Y volvimos a preguntar. Y otra vez, por si acaso.' },
  { id: 'jokes', shape: 'laugh', text: 'Nos reímos hasta con los chistes malos. Sobre todo con los malos.' },
  { id: 'faces', shape: 'face', text: 'Tod@s hemos puesto esta cara delante de un error.' },
  {
    id: 'walks',
    shape: 'sleep',
    text: 'Y tod@s hemos luchado contra el sueño. Algun@s, dando paseos por la clase.',
  },
  { id: 'help', shape: 'braces', text: 'Cuando algo no salía, siempre había alguien dispuesto a explicarlo.' },
  { id: 'team', shape: 'heart', text: 'Empezamos siendo compañer@s de clase y acabamos siendo un equipo.' },
  {
    id: 'tree',
    shape: 'tree',
    title: 'Feliz Navidad',
    text: 'Feliz Año Nuevo y felices Reyes. Buenos días, buenas tardes, buenas noches y hasta mañana.',
  },
];

// What is seen before the story starts.
export const START = {
  shape: 'wreath',
  text: 'Una felicitación para el equipo',
  open: 'Abrir felicitación',
  soundHint: 'Con música',
};

export const LABELS = {
  openLetter: 'Abrir la carta',
  playMusic: 'Poner música',
  stopMusic: 'Quitar música',
  navigation: 'Escenas de la felicitación',
};
