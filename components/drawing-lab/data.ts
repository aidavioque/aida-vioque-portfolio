// Content for the drawing studio: prompts to unlock and the exercise catalogue.

// Subjects you turn your page of shapes into, once it's full.
export const PROMPTS: { emoji: string; label: string }[] = [
  { emoji: '🐱', label: 'gatos' },
  { emoji: '🎂', label: 'tartas' },
  { emoji: '🐊', label: 'cocodrilos' },
  { emoji: '🕰️', label: 'relojes' },
  { emoji: '🤖', label: 'robots' },
  { emoji: '👾', label: 'monstruos' },
  { emoji: '🪴', label: 'plantas' },
  { emoji: '🐟', label: 'peces' },
  { emoji: '🐦', label: 'pájaros' },
  { emoji: '🏠', label: 'casas' },
  { emoji: '🚗', label: 'coches' },
  { emoji: '🚀', label: 'naves espaciales' },
  { emoji: '🦕', label: 'dinosaurios' },
  { emoji: '🐛', label: 'bichos' },
  { emoji: '🎩', label: 'sombreros' },
  { emoji: '☕', label: 'tazas de café' },
  { emoji: '👻', label: 'fantasmas' },
  { emoji: '🌸', label: 'flores' },
  { emoji: '🍄', label: 'setas' },
  { emoji: '🐙', label: 'pulpos' },
  { emoji: '🏰', label: 'castillos' },
  { emoji: '🎸', label: 'instrumentos' },
  { emoji: '🦖', label: 'criaturas' },
  { emoji: '🍜', label: 'comida rara' },
  { emoji: '🐳', label: 'ballenas' },
  { emoji: '🧙', label: 'personajes' },
];

export type Exercise = {
  id: string;
  emoji: string;
  title: string;
  tagline: string; // short one-liner for the card
  trains: string[]; // skills it works on
  available: boolean; // is it playable yet?
};

// The catalogue. Only "formas" is interactive so far; the rest are the ideas
// Aida can pick from to build next.
export const EXERCISES: Exercise[] = [
  {
    id: 'formas',
    emoji: '🔺',
    title: 'Formas y prompts',
    tagline:
      'Llena la página de formas locas y desbloquea qué dibujar con ellas.',
    trains: ['soltar la mano', 'imaginación', 'composición'],
    available: true,
  },
  {
    id: 'una-linea',
    emoji: '✏️',
    title: 'Un trazo, una criatura',
    tagline: 'Dibuja una criatura sin levantar el lápiz del papel.',
    trains: ['línea continua', 'soltar control'],
    available: false,
  },
  {
    id: 'silueta',
    emoji: '⬛',
    title: 'Silueta misteriosa',
    tagline: 'Te doy una mancha negra: conviértela en algo reconocible.',
    trains: ['imaginación', 'luz y sombra'],
    available: false,
  },
  {
    id: 'gestos',
    emoji: '⏱️',
    title: 'Ritmo de gestos',
    tagline: '30 segundos por dibujo. Rápido, antes de que suene.',
    trains: ['gesto', 'velocidad'],
    available: false,
  },
  {
    id: 'paleta',
    emoji: '🎨',
    title: 'Paleta a ciegas',
    tagline: 'Tres colores al azar y un tema. Solo esos.',
    trains: ['color', 'límites creativos'],
    available: false,
  },
  {
    id: 'hibrido',
    emoji: '🐙',
    title: 'Mezcla imposible',
    tagline: 'Dos cosas al azar (pulpo + tren): fusiónalas.',
    trains: ['diseño de criaturas', 'imaginación'],
    available: false,
  },
  {
    id: 'emocion',
    emoji: '😢',
    title: 'Emoción + objeto',
    tagline: 'Una tostadora melancólica. Un buzón furioso.',
    trains: ['expresión', 'storytelling'],
    available: false,
  },
  {
    id: 'cadaver',
    emoji: '🧩',
    title: 'Cadáver exquisito',
    tagline: 'Cabeza, torso y patas, cada parte en un estilo distinto.',
    trains: ['composición', 'humor'],
    available: false,
  },
  {
    id: 'punto-vista',
    emoji: '🔎',
    title: 'Punto de vista raro',
    tagline: 'Algo cotidiano desde abajo, desde arriba o muy de cerca.',
    trains: ['perspectiva', 'observación'],
    available: false,
  },
  {
    id: 'texturas',
    emoji: '🌀',
    title: 'Reto de texturas',
    tagline: 'El mismo objeto relleno de escamas, pelo, puntos, rayas...',
    trains: ['textura', 'patrón'],
    available: false,
  },
  {
    id: 'coleccion',
    emoji: '🎩',
    title: 'Colección de un tema',
    tagline: 'Llena la hoja: 20 tazas distintas, 15 sombreros...',
    trains: ['ideación', 'diseño'],
    available: false,
  },
  {
    id: 'lettering',
    emoji: '🔤',
    title: 'Palabra ilustrada',
    tagline: 'Dibuja la palabra FRÍO como si lo fuera.',
    trains: ['tipografía', 'concepto'],
    available: false,
  },
  {
    id: 'tres-estilos',
    emoji: '3️⃣',
    title: 'La misma cosa, 3 estilos',
    tagline: 'Un objeto en realista, cartoon y minimalista.',
    trains: ['rango de estilo'],
    available: false,
  },
  {
    id: 'vinetas',
    emoji: '💬',
    title: 'Mini-historia en 4 viñetas',
    tagline: 'Un comienzo absurdo. Termínalo en cuatro dibujos.',
    trains: ['narrativa', 'secuencia'],
    available: false,
  },
  {
    id: 'manchas',
    emoji: '🫧',
    title: 'Solo manchas',
    tagline: 'Manchas al azar; encuentra las figuras escondidas dentro.',
    trains: ['ver formas', 'improvisar'],
    available: false,
  },
  {
    id: 'mano-mala',
    emoji: '🙈',
    title: 'Mano mala',
    tagline: 'Dibuja con la otra mano o sin mirar. Suelta el control.',
    trains: ['soltar perfeccionismo', 'diversión'],
    available: false,
  },
  {
    id: 'autorretrato',
    emoji: '🍐',
    title: 'Autorretrato deformado',
    tagline: 'Dibújate como fruta, robot, villano o animal.',
    trains: ['caricatura', 'personalidad'],
    available: false,
  },
  {
    id: 'calentar',
    emoji: '➰',
    title: 'Garabato para calentar',
    tagline: 'Dos minutos llenando la hoja de un mismo garabato.',
    trains: ['calentamiento', 'control motor'],
    available: false,
  },
];
