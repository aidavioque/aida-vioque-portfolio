/*
 * Mi taller — motor de la app de ejercicios de dibujo.
 *
 * App autónoma en JS de navegador (sin dependencias). initTaller() se ejecuta
 * una vez desde el componente cliente: monta la UI sobre #root, engancha los
 * eventos a ese elemento y devuelve una función de limpieza que detiene el
 * temporizador al desmontar.
 */
/* eslint-disable */

export default function initTaller() {
  'use strict';

  /* =====================================================================
       CONTENT
       ===================================================================== */

  // Subjects you unlock and draw, using your one shape as the base.
  var PROMPTS = [
    ['🐱', 'gatos', 'gato'],
    ['🎂', 'tartas', 'tarta'],
    ['🐊', 'cocodrilos', 'cocodrilo'],
    ['🕰️', 'relojes', 'reloj'],
    ['🤖', 'robots', 'robot'],
    ['👾', 'monstruos', 'monstruo'],
    ['🪴', 'plantas', 'planta'],
    ['🐟', 'peces', 'pez'],
    ['🐦', 'pájaros', 'pájaro'],
    ['🏠', 'casas', 'casa'],
    ['🚗', 'coches', 'coche'],
    ['🚀', 'naves', 'nave'],
    ['🦕', 'dinosaurios', 'dinosaurio'],
    ['🐛', 'bichos', 'bicho'],
    ['🎩', 'sombreros', 'sombrero'],
    ['☕', 'tazas', 'taza'],
    ['👻', 'fantasmas', 'fantasma'],
    ['🌸', 'flores', 'flor'],
    ['🍄', 'setas', 'seta'],
    ['🐙', 'pulpos', 'pulpo'],
    ['🏰', 'castillos', 'castillo'],
    ['🐳', 'ballenas', 'ballena'],
    ['🧙', 'personajes', 'personaje'],
    ['🍔', 'comida', 'plato'],
    ['🪐', 'planetas', 'planeta'],
    ['☄️', 'cometas', 'cometa'],
    ['🌋', 'volcanes', 'volcán'],
    ['🐉', 'dragones', 'dragón'],
    ['🪼', 'medusas', 'medusa'],
    ['🦉', 'búhos', 'búho'],
    ['🌵', 'cactus', 'cactus'],
    ['🧜', 'sirenas', 'sirena'],
    ['🦖', 'criaturas', 'criatura'],
    ['🗼', 'faros', 'faro'],
    ['🎈', 'globos', 'globo'],
    ['🦀', 'cangrejos', 'cangrejo'],
    ['🌙', 'lunas', 'luna'],
    ['🦎', 'lagartos', 'lagarto'],
    ['🦄', 'unicornios', 'unicornio'],
    ['🧚', 'hadas', 'hada'],
    ['🧙', 'magos', 'mago'],
    ['🧜', 'sirenas', 'sirena'],
    ['🐲', 'dragoncitos', 'dragoncito'],
    ['👽', 'aliens', 'alien'],
    ['🧌', 'trols', 'trol'],
    ['🍬', 'caramelos', 'caramelo'],
  ];

  // Things to draw, on purpose spanning "lejanía": from the everyday (a
  // mug, a mushroom) to the far and strange (a comet, an axolotl, a golem).
  // [emoji, word]. Emoji '' = no emoji.
  var SUBJECTS = [
    // cotidiano
    ['☕', 'taza'],
    ['🪑', 'silla'],
    ['☂️', 'paraguas'],
    ['✂️', 'tijeras'],
    ['💡', 'bombilla'],
    ['🔑', 'llave'],
    ['🧳', 'maleta'],
    ['🎩', 'sombrero'],
    ['👓', 'gafas'],
    ['🕯️', 'vela'],
    ['🫖', 'tetera'],
    ['📷', 'cámara'],
    ['🧦', 'calcetín'],
    ['🪥', 'cepillo de dientes'],
    ['🎈', 'globo'],
    // plantas y comida
    ['🍄', 'seta'],
    ['🌵', 'cactus'],
    ['🌻', 'girasol'],
    ['🍍', 'piña'],
    ['🥑', 'aguacate'],
    ['🌶️', 'guindilla'],
    ['🧄', 'ajo'],
    ['🍉', 'sandía'],
    // animales cercanos
    ['🐱', 'gato'],
    ['🐶', 'perro'],
    ['🐰', 'conejo'],
    ['🐭', 'ratón'],
    ['🐔', 'gallina'],
    ['🐷', 'cerdo'],
    ['🐴', 'caballo'],
    ['🐌', 'caracol'],
    // animales lejanos / raros
    ['🦎', 'camaleón'],
    ['🦥', 'perezoso'],
    ['🦔', 'erizo'],
    ['🦩', 'flamenco'],
    ['🦉', 'búho'],
    ['🐧', 'pingüino'],
    ['🦭', 'foca'],
    ['🦫', 'castor'],
    ['🐙', 'pulpo'],
    ['🪼', 'medusa'],
    ['🦀', 'cangrejo'],
    ['🐠', 'caballito de mar'],
    ['🦋', 'mariposa'],
    ['🪲', 'escarabajo'],
    ['🐝', 'abeja'],
    // grande / naturaleza
    ['🐳', 'ballena'],
    ['🦈', 'tiburón'],
    ['🦕', 'dinosaurio'],
    ['🌋', 'volcán'],
    ['⛰️', 'montaña'],
    ['🧊', 'iceberg'],
    ['🌊', 'ola'],
    ['🌪️', 'tornado'],
    ['🌈', 'arcoíris'],
    ['☁️', 'nube'],
    ['🌵', 'cactus'],
    // cósmico / lejano
    ['🪐', 'planeta'],
    ['☄️', 'cometa'],
    ['🌙', 'luna'],
    ['⭐', 'estrella'],
    ['🛰️', 'satélite'],
    ['🚀', 'cohete'],
    ['🌌', 'galaxia'],
    // mítico / inventado
    ['🐉', 'dragón'],
    ['🦄', 'unicornio'],
    ['👻', 'fantasma'],
    ['🧜', 'sirena'],
    ['🤖', 'robot'],
    ['🧌', 'trol'],
    ['🔮', 'bola de cristal'],
    // objetos con encanto
    ['🚲', 'bicicleta'],
    ['🚂', 'tren'],
    ['⛵', 'barco'],
    ['🗼', 'faro'],
    ['🏰', 'castillo'],
    ['🎪', 'carpa de circo'],
    ['🪁', 'cometa de juguete'],
    // jugosos de dibujar: bichos con carácter, objetos curiosos, cacharros
    ['🦑', 'calamar'],
    ['🐢', 'tortuga'],
    ['🦊', 'zorro'],
    ['🦝', 'mapache'],
    ['🐻', 'oso'],
    ['🦦', 'nutria'],
    ['🦚', 'pavo real'],
    ['🐡', 'pez globo'],
    ['🦕', 'dinosaurio'],
    ['🐲', 'dragón oriental'],
    ['🧜', 'tritón'],
    ['🧞', 'genio'],
    ['🎷', 'saxofón'],
    ['🎸', 'guitarra'],
    ['📻', 'radio antigua'],
    ['🧭', 'brújula'],
    ['💀', 'calavera'],
    ['🏮', 'farolillo'],
    ['⚓', 'ancla'],
    ['🪔', 'lámpara de aceite'],
    ['🎠', 'tiovivo'],
    ['🛸', 'platillo volante'],
    ['🎃', 'calabaza'],
    ['🍇', 'uvas'],
    ['🌰', 'castaña'],
    ['🪷', 'nenúfar'],
    ['🐚', 'concha'],
    ['🍯', 'tarro de miel'],
    ['🧀', 'queso'],
    ['🫧', 'pompas de jabón'],
    ['🪆', 'matrioska'],
    ['♟️', 'pieza de ajedrez'],
  ];

  var EMOTIONS = [
    'melancólico',
    'eufórico',
    'furioso',
    'tímido',
    'celoso',
    'orgulloso',
    'aburrido',
    'aterrado',
    'enamorado',
    'nostálgico',
    'travieso',
    'agotado',
    'sereno',
    'ansioso',
    'victorioso',
    'avergonzado',
    'soñador',
    'ofendido',
    'presumido',
    'gruñón',
    'curioso',
    'esperanzado',
    'desconfiado',
    'embobado',
    'hambriento',
    'mareado',
    'indignado',
    'pícaro',
    'melodramático',
    'zen',
  ];

  var STYLES = [
    'elegante',
    'monstruoso',
    'tierno',
    'futurista',
    'medieval',
    'de los 80',
    'barroco',
    'minimalista',
    'punk',
    'kawaii',
    'steampunk',
    'cavernícola',
    'de peluche',
    'robótico',
    'fantasmal',
    'art déco',
    'caricatura',
    'gótico',
    'de dibujo animado',
    'realista',
    'manga',
    'acuarela',
    'pixel art',
    'tribal',
    'victoriano',
    'naif',
    'grafiti',
    'de cuento de hadas',
    'de cómic noir',
    'psicodélico',
  ];

  var COLORS = [
    { n: 'rojo', hex: '#e4443a' },
    { n: 'azul cobalto', hex: '#2f5fd0' },
    { n: 'amarillo mostaza', hex: '#e0a92b' },
    { n: 'verde menta', hex: '#57c99a' },
    { n: 'rosa chicle', hex: '#f27bb0' },
    { n: 'morado', hex: '#8a5cd1' },
    { n: 'turquesa', hex: '#31b6c4' },
    { n: 'naranja', hex: '#ef8a3c' },
    { n: 'coral', hex: '#f4816b' },
    { n: 'lila', hex: '#b7a3e6' },
    { n: 'ocre', hex: '#c08a4a' },
    { n: 'verde oliva', hex: '#8a9a45' },
    { n: 'negro', hex: '#20242c' },
    { n: 'blanco roto', hex: '#eae4d8' },
    { n: 'marrón', hex: '#8a5a3c' },
    { n: 'azul cielo', hex: '#7ec7ff' },
  ];

  var TEXTURES = [
    'escamas',
    'pelo largo',
    'plumas',
    'lunares',
    'rayas',
    'ladrillos',
    'lana',
    'burbujas',
    'madera',
    'piedra',
    'espinas',
    'tela de cuadros',
    'cremalleras',
    'pinchos',
    'ojos por todas partes',
    'flores diminutas',
    'hojas',
    'cristales',
    'óxido',
    'encaje',
    'mosaico',
    'escarcha',
    'panal de abeja',
    'remaches',
    'tentáculos',
    'nubes esponjosas',
  ];

  var VIEWPOINTS = [
    'desde muy abajo',
    'a vista de pájaro',
    'a ras de suelo',
    'en primerísimo plano',
    'reflejado en un charco',
    'a contraluz',
    'desde dentro',
    'medio escondido',
    'gigante, ocupando toda la hoja',
    'diminuto en la esquina',
    'desde el techo',
    'por el ojo de una cerradura',
    'reflejado en una cuchara',
    'medio bajo el agua',
    'asomando por una esquina',
  ];

  // Botánica y aves, de lo cercano a lo exótico. [emoji, nombre].
  var PLANTS = [
    ['🌼', 'margarita'],
    ['🌻', 'girasol'],
    ['🌵', 'cactus'],
    ['🌿', 'helecho'],
    ['🍄', 'seta'],
    ['🌷', 'tulipán'],
    ['🌹', 'rosa'],
    ['🪷', 'flor de loto'],
    ['🌴', 'palmera'],
    ['🎍', 'bambú'],
    ['☘️', 'trébol'],
    ['🌾', 'espiga'],
    ['🪴', 'suculenta'],
    ['🥀', 'flor marchita'],
    ['', 'planta carnívora'],
    ['', 'orquídea rara'],
    ['', 'baobab'],
    ['', 'drago'],
    ['', 'cardo'],
    ['', 'nenúfar gigante'],
    ['', 'planta trepadora'],
    ['', 'musgo'],
    ['', 'alga marina'],
    ['', 'seta luminosa'],
    ['', 'rafflesia (flor gigante)'],
    ['', 'diente de león'],
    ['', 'venus atrapamoscas'],
    ['', 'sauce llorón'],
    ['', 'planta del dinero'],
    ['', 'aloe vera'],
    ['', 'flor de pascua'],
    ['', 'liana de la selva'],
    ['', 'coral de tierra'],
    ['', 'planta de aire'],
  ];

  var PLANT_TWISTS = [
    'carnívora',
    'gigante',
    'diminuta',
    'trepadora',
    'con flores rarísimas',
    'que vive bajo el agua',
    'fluorescente',
    'peluda',
    'con frutos imposibles',
    'en una maceta con cara',
  ];

  var BIRDS = [
    ['🐦', 'gorrión'],
    ['🕊️', 'paloma'],
    ['🦆', 'pato'],
    ['🦉', 'búho'],
    ['🦅', 'águila'],
    ['🦩', 'flamenco'],
    ['🦜', 'loro'],
    ['🐧', 'pingüino'],
    ['🦢', 'cisne'],
    ['🦚', 'pavo real'],
    ['🐓', 'gallo'],
    ['🐤', 'polluelo'],
    ['', 'petirrojo'],
    ['', 'mirlo'],
    ['', 'tucán'],
    ['', 'colibrí'],
    ['', 'martín pescador'],
    ['', 'abubilla'],
    ['', 'quetzal'],
    ['', 'ave del paraíso'],
    ['', 'cálao'],
    ['', 'cacatúa'],
    ['', 'avestruz'],
    ['', 'garza'],
    ['', 'urraca'],
    ['', 'búho nival'],
    ['', 'pelícano'],
    ['', 'grulla coronada'],
    ['', 'kiwi'],
    ['', 'frailecillo'],
    ['', 'carpintero'],
    ['', 'golondrina'],
  ];

  var BIRD_POSES = [
    'volando',
    'posado en una rama',
    'cantando',
    'esponjado como una bola',
    'limpiándose las plumas',
    'a punto de despegar',
    'incubando',
    'robando comida',
    'visto desde abajo',
    'con las alas abiertas',
  ];

  // Fantasy beings to design. [emoji, nombre]. '' = sin emoji.
  var FANTASY = [
    ['🐉', 'dragón'],
    ['🦄', 'unicornio'],
    ['🧜', 'sirena'],
    ['🧚', 'hada'],
    ['🧞', 'genio'],
    ['🧛', 'vampiro'],
    ['🧟', 'zombi'],
    ['🧌', 'ogro'],
    ['🐺', 'hombre lobo'],
    ['🔥', 'fénix'],
    ['🐙', 'kraken'],
    ['🦅', 'grifo'],
    ['🐍', 'basilisco'],
    ['🐴', 'centauro'],
    ['🐂', 'minotauro'],
    ['🦁', 'quimera'],
    ['🗿', 'gólem'],
    ['👻', 'espectro'],
    ['🧙', 'mago'],
    ['🧝', 'elfo'],
    ['🧔', 'enano'],
    ['🕷️', 'araña gigante'],
    ['🦎', 'wyvern'],
    ['🧊', 'gigante de hielo'],
    ['', 'mantícora'],
    ['', 'hipogrifo'],
    ['', 'cíclope'],
    ['', 'banshee'],
    ['', 'dríade'],
    ['', 'cerbero'],
    ['', 'hidra de siete cabezas'],
    ['', 'esfinge'],
    ['', 'trol de las cavernas'],
    ['', 'duende travieso'],
    ['', 'espíritu del bosque'],
    ['', 'kitsune (zorro de nueve colas)'],
    ['', 'gárgola'],
    ['', 'quimera de biblioteca'],
  ];

  var FANTASY_TWISTS = [
    'de hielo',
    'de fuego',
    'de dos cabezas',
    'con armadura',
    'hecho de plantas',
    'bebé',
    'anciano y sabio',
    'guardián de un tesoro',
    'diminuto',
    'colosal',
    'de cristal',
    'de sombras',
    'con demasiadas alas',
    'medio máquina',
  ];

  // Easy, recognisable things for the timed round. [emoji, word].
  var DRAW_THINGS = [
    ['🏠', 'casa'],
    ['🐟', 'pez'],
    ['☕', 'taza'],
    ['🚲', 'bici'],
    ['🐱', 'gato'],
    ['🌳', 'árbol'],
    ['🚗', 'coche'],
    ['☀️', 'sol'],
    ['🌷', 'flor'],
    ['⛵', 'barco'],
    ['☂️', 'paraguas'],
    ['🍌', 'plátano'],
    ['👓', 'gafas'],
    ['⏰', 'reloj'],
    ['🚀', 'cohete'],
    ['🎩', 'sombrero'],
    ['🔑', 'llave'],
    ['⭐', 'estrella'],
    ['🍄', 'seta'],
    ['🐦', 'pájaro'],
    ['🦋', 'mariposa'],
    ['🐘', 'elefante'],
    ['🍎', 'manzana'],
    ['🏔️', 'montaña'],
    ['🐢', 'tortuga'],
    ['✏️', 'lápiz'],
    ['🎈', 'globo'],
    ['🧦', 'calcetín'],
    ['🐙', 'pulpo'],
    ['🌙', 'luna'],
    ['🦴', 'hueso'],
    ['🪑', 'silla'],
    ['🍦', 'helado'],
    ['🐌', 'caracol'],
    ['🔔', 'campana'],
    ['🧸', 'osito'],
    ['🍕', 'pizza'],
    ['🐸', 'rana'],
    ['🎸', 'guitarra'],
    ['🪁', 'cometa'],
    ['🐝', 'abeja'],
    ['🍩', 'dónut'],
    ['🕶️', 'gafas de sol'],
    ['🧁', 'magdalena'],
    ['🐳', 'ballena'],
    ['🌵', 'cactus'],
    ['⚽', 'balón'],
    ['🪷', 'flor de loto'],
    ['🦆', 'pato'],
  ];

  var TASKS = [
    'peinar gatos',
    'doblar nubes',
    'contar estrellas',
    'despertar caracoles',
    'planchar el mar',
    'sacar brillo a la luna',
    'hacer cosquillas a un cactus',
    'traducir el viento',
    'ordenar hormigas',
    'apagar el sol por las noches',
    'envolver la niebla',
    'afinar el canto de los pájaros',
    'columpiar tortugas',
    'recoger la sombra de la gente',
    'quitar las arrugas al mar',
    'poner nombre a las olas',
    'enrollar los relámpagos',
    'sacudir el polvo de la luna',
    'peinar el humo',
  ];

  var DISHES = [
    'sopa de nubes',
    'tarta de tornillos',
    'helado de truenos',
    'espaguetis de arcoíris',
    'sushi de cometas',
    'flan de sombras',
    'pizza de estrellas',
    'gazpacho de niebla',
    'brochetas de relámpagos',
    'pastel de engranajes',
    'ensalada de botones',
    'caldo de piedras',
    'galletas de luna',
    'batido de lluvia',
    'ramen de nebulosa',
    'donut de eclipse',
    'paella de constelaciones',
    'fondue de lava',
    'tarta de mil ojos',
    'gelatina de fantasmas',
    'brownie de agujero negro',
  ];

  var SCENES = [
    'unos pies asomando tras una cortina',
    'una puerta entreabierta con luz dentro',
    'una sombra enorme en la pared',
    'una mano saliendo del agua',
    'una escalera que sube hacia la niebla',
    'dos ojos en la oscuridad',
    'un sombrero abandonado en un banco',
    'una ventana con algo mirando',
    'huellas que terminan de golpe',
    'una silla volcada y una taza rota',
    'una cola asomando bajo la cama',
    'una carta a medio abrir',
    'un paraguas flotando calle abajo',
    'una puerta diminuta en la raíz de un árbol',
    'una maleta abierta llena de niebla',
    'un globo enganchado en un tejado',
    'una escalera de caracol que no acaba',
    'una farola encendida a mediodía',
  ];

  var STORIES = [
    'un huevo encuentra una escalera',
    'una tostadora se enamora',
    'un pez decide vivir en tierra',
    'a una nube le da miedo llover',
    'un calcetín busca a su pareja',
    'una farola quiere ser una estrella',
    'un caracol llega tarde a todo',
    'una llave no encuentra su cerradura',
    'un fantasma con hipo',
    'una montaña que quiere viajar',
    'un paraguas que odia la lluvia',
    'una araña teje algo inesperado',
    'a la luna se le olvida salir',
    'un robot encuentra una flor',
    'un dragón resfriado',
    'una sombra se independiza de su dueño',
    'un reloj decide ir hacia atrás',
    'una semilla con prisa por crecer',
  ];

  var COLLECTIONS = [
    'tazas',
    'sombreros',
    'setas',
    'cactus',
    'monstruos',
    'puertas',
    'ventanas',
    'narices',
    'ojos',
    'manos',
    'peces raros',
    'casas',
    'árboles',
    'zapatos',
    'llaves',
    'insectos',
    'tartas',
    'nubes',
    'planetas',
    'criaturas marinas',
    'teteras',
    'caracolas',
    'peinados imposibles',
    'hongos luminosos',
    'robots pequeños',
    'huevos con dibujos',
    'hojas de otoño',
    'gárgolas',
    'pociones',
    'antifaces',
  ];

  var PLACES = [
    'una isla con forma de animal',
    'una ciudad amurallada',
    'una mazmorra de 6 salas',
    'un archipiélago de islas diminutas',
    'un parque de atracciones',
    'un bosque con un río',
    'una estación espacial',
    'un pueblo colgado de una montaña',
    'un mercado laberíntico',
    'un jardín secreto',
    'una cueva con pasadizos',
    'un reino bajo el mar',
    'una ciudad dentro de un árbol gigante',
    'un balneario de brujas',
    'un puerto de dirigibles',
    'una biblioteca infinita',
    'un cementerio de barcos',
    'una montaña hueca con escaleras',
  ];

  var PORTADAS = [
    'los últimos 3 libros que has leído',
    'tu libro favorito de este año',
    'un libro que dejaste a medias',
    'el último que te enganchó',
    'los que leíste este mes',
    'un cómic o novela gráfica reciente',
    'un libro de tu infancia',
    'el que más te ha marcado',
    'un libro que quieres leer pronto',
    'el que te regalaron',
    'un clásico que releerías',
    'el de la portada más fea que recuerdes',
  ];

  // Animals with character + jobs, for anthropomorphic character design.
  var ANIMALS = [
    'gato',
    'perro',
    'zorro',
    'oso',
    'conejo',
    'lobo',
    'tigre',
    'panda',
    'mapache',
    'erizo',
    'búho',
    'pingüino',
    'rana',
    'cocodrilo',
    'elefante',
    'jirafa',
    'hipopótamo',
    'rinoceronte',
    'mono',
    'koala',
    'ardilla',
    'nutria',
    'tejón',
    'cabra',
    'cerdo',
    'gallo',
    'pato',
    'tortuga',
    'camaleón',
    'perezoso',
    'capibara',
    'llama',
    'topo',
    'murciélago',
    'pulpo',
  ];

  var ROLES = [
    'pirata',
    'chef',
    'detective',
    'astronauta',
    'bombero',
    'científica loca',
    'cartero',
    'bailarín',
    'boxeador',
    'jardinero',
    'DJ',
    'samurái',
    'rey cansado',
    'vagabundo elegante',
    'superhéroe',
    'ladrón de guante blanco',
    'domador de circo',
    'pintor bohemio',
    'marinero',
    'doctora',
    'granjero',
    'caballero medieval',
    'barista',
    'mago de escenario',
    'bibliotecaria',
  ];

  // ---- prompt builders: each returns { instr, blocks[] } ----
  function P(a) {
    return a[Math.floor(Math.random() * a.length)];
  }
  function sample(a, k) {
    var c = a.slice(),
      o = [];
    for (var i = 0; i < k && c.length; i++)
      o.push(c.splice(Math.floor(Math.random() * c.length), 1)[0]);
    return o;
  }
  function pBig(emoji, text, label) {
    return (
      '<div class="pblock">' +
      (label ? '<span class="pl">' + label + '</span>' : '') +
      (emoji ? '<span class="pemoji">' + emoji + '</span>' : '') +
      '<span class="pbig">' +
      text +
      '</span></div>'
    );
  }
  function val(label, value) {
    return (
      '<div class="pblock"><span class="pl">' +
      label +
      '</span><span class="pval">' +
      value +
      '</span></div>'
    );
  }
  function plus() {
    return '<div class="pplus">+</div>';
  }
  function swatches(label, cols) {
    return (
      '<div class="pblock"><span class="pl">' +
      label +
      '</span><div class="sw-row">' +
      cols
        .map(function (c) {
          return (
            '<span class="sw"><span class="dot" style="background:' +
            c.hex +
            '"></span>' +
            c.n +
            '</span>'
          );
        })
        .join('') +
      '</div></div>'
    );
  }
  function subj() {
    return P(SUBJECTS);
  }

  var BUILD = {
    linea: function () {
      var s = subj();
      return {
        instr: 'Dibújalo de un solo trazo, sin levantar el lápiz.',
        blocks: [pBig(s[0], s[1])],
      };
    },
    hibrido: function () {
      var a = sample(SUBJECTS, 2);
      return {
        instr: 'Fusiona las dos en una sola criatura.',
        blocks: [pBig(a[0][0], a[0][1]), plus(), pBig(a[1][0], a[1][1])],
      };
    },
    emocion: function () {
      var s = subj();
      return {
        instr: 'Dibuja el objeto sintiendo esa emoción.',
        blocks: [pBig(s[0], s[1], 'objeto'), val('emoción', P(EMOTIONS))],
      };
    },
    estilos: function () {
      var s = subj();
      return {
        instr: 'Dibújalo en los tres estilos.',
        blocks: [
          pBig(s[0], s[1], 'objeto'),
          val('3 estilos', sample(STYLES, 3).join(' · ')),
        ],
      };
    },
    texturas: function () {
      var s = subj();
      return {
        instr: 'Dibújalo y rellénalo entero de esa textura.',
        blocks: [pBig(s[0], s[1], 'objeto'), val('textura', P(TEXTURES))],
      };
    },
    vista: function () {
      var s = subj();
      return {
        instr: 'Dibújalo desde ese punto de vista.',
        blocks: [
          pBig(s[0], s[1], 'objeto'),
          val('punto de vista', P(VIEWPOINTS)),
        ],
      };
    },
    paleta: function () {
      var s = subj();
      return {
        instr: 'Dibújalo usando SOLO esos tres colores.',
        blocks: [
          swatches('paleta', sample(COLORS, 3)),
          pBig(s[0], s[1], 'tema'),
        ],
      };
    },
    menu: function () {
      return {
        instr: 'Dibújalo apetecible, como de menú.',
        blocks: [pBig('🍽️', P(DISHES))],
      };
    },
    ilustra: function () {
      return {
        instr: 'Dibuja exactamente esta escena, tal cual suena.',
        blocks: [pBig('', P(SCENES))],
      };
    },
    escena: function () {
      return {
        instr: 'Parte de aquí y dibuja qué hay alrededor y qué está pasando.',
        blocks: [pBig('', P(SCENES))],
      };
    },
    planta: function () {
      var p = P(PLANTS),
        b = [pBig(p[0], p[1], 'planta')];
      if (Math.random() < 0.55) b.push(val('con un toque', P(PLANT_TWISTS)));
      return {
        instr: 'Dibújala inventando sus hojas, flores y raíces.',
        blocks: b,
      };
    },
    pajaro: function () {
      var p = P(BIRDS),
        b = [pBig(p[0], p[1], 'ave')];
      if (Math.random() < 0.55) b.push(val('pose', P(BIRD_POSES)));
      return {
        instr:
          'Dibújalo con su silueta y sus plumas. Exagera lo que lo hace único.',
        blocks: b,
      };
    },
    plantachar: function () {
      var p = P(PLANTS);
      return {
        instr:
          'Imagina qué carácter tendría por su forma y dibújala fusionada con un personaje que lo refleje.',
        blocks: [pBig(p[0], p[1], 'planta')],
      };
    },
    fantasia: function () {
      var p = P(FANTASY),
        b = [pBig(p[0], p[1], 'criatura')];
      if (Math.random() < 0.55) b.push(val('con un rasgo', P(FANTASY_TWISTS)));
      return {
        instr:
          'Diséñala a tu manera: su cuerpo, su cara, su actitud. Invéntate los detalles.',
        blocks: b,
      };
    },
    animalrol: function () {
      return {
        instr:
          'Dibújalo como un personaje con ese oficio: ropa, pose, herramientas.',
        blocks: [val('animal', P(ANIMALS)), val('de oficio', P(ROLES))],
      };
    },
    maquina: function () {
      return {
        instr: 'Diseña la máquina que lo haría.',
        blocks: [pBig('⚙️', 'una máquina para ' + P(TASKS))],
      };
    },
    vinetas: function () {
      return {
        instr: 'Termínalo en 4 viñetas: inicio, algo pasa, giro y final.',
        blocks: [pBig('', P(STORIES))],
      };
    },
    coleccion: function () {
      return {
        instr: 'Llena la hoja de variantes distintas.',
        blocks: [pBig('', 'una colección de ' + P(COLLECTIONS))],
      };
    },
    mapa: function () {
      return {
        instr: 'Dibuja el plano como si fuera real: nombres, caminos, brújula.',
        blocks: [pBig('🗺️', P(PLACES))],
      };
    },
    portadas: function () {
      return {
        instr: 'Dibuja esas portadas de memoria, como las recuerdes.',
        blocks: [pBig('📚', P(PORTADAS))],
      };
    },
    cadaver: function () {
      var s = sample(STYLES, 3);
      return {
        instr: 'Divide la hoja en 3 y dibuja cada parte en su estilo.',
        blocks: [val('cabeza', s[0]), val('torso', s[1]), val('piernas', s[2])],
      };
    },
  };

  // The exercise catalogue. "formas" plays the shape generator; every other
  // exercise hands you something (mode "prompt"); "garabatos" is a timer
  // exercise coming next. The app always gives you something to draw.
  var EXERCISES = [
    {
      id: 'formas',
      e: '🔺',
      t: 'Formas y prompts',
      mode: 'formas',
      d: 'Una forma abstracta para llenar tu hoja; luego, qué dibujar con ella.',
      tr: ['soltar la mano', 'imaginación'],
    },
    {
      id: 'linea',
      e: '✏️',
      t: 'De un solo trazo',
      mode: 'prompt',
      d: 'Te doy algo y lo dibujas sin levantar el lápiz.',
      tr: ['línea continua', 'soltar control'],
    },
    {
      id: 'hibrido',
      e: '🐙',
      t: 'Mezcla imposible',
      mode: 'prompt',
      d: 'Dos cosas al azar: fusiónalas en una.',
      tr: ['criaturas', 'imaginación'],
    },
    {
      id: 'emocion',
      e: '😢',
      t: 'Emoción + objeto',
      mode: 'prompt',
      d: 'Un objeto sintiendo una emoción.',
      tr: ['expresión', 'storytelling'],
    },
    {
      id: 'estilos',
      e: '3️⃣',
      t: 'Un objeto, 3 versiones',
      mode: 'prompt',
      d: 'Un objeto y tres estilos sorpresa.',
      tr: ['rango de estilo', 'juego'],
    },
    {
      id: 'menu',
      e: '🍲',
      t: 'Menú imposible',
      mode: 'prompt',
      d: 'Un plato inventado: dibújalo apetecible.',
      tr: ['imaginación', 'textura'],
    },
    {
      id: 'ilustra',
      e: '🖼️',
      t: 'Ilustra la frase',
      mode: 'prompt',
      d: 'Te doy una escena en palabras; dibújala tal cual.',
      tr: ['ilustración', 'composición'],
    },
    {
      id: 'escena',
      e: '🚪',
      t: 'Continúa la escena',
      mode: 'prompt',
      d: 'Te doy un trozo de escena y dibujas el resto.',
      tr: ['composición', 'narrativa'],
    },
    {
      id: 'maquina',
      e: '⚙️',
      t: 'Máquina inútil',
      mode: 'prompt',
      d: 'Diseña la máquina que hace algo absurdo.',
      tr: ['diseño', 'humor'],
    },
    {
      id: 'vista',
      e: '🔎',
      t: 'Punto de vista raro',
      mode: 'prompt',
      d: 'Un objeto desde un ángulo inesperado.',
      tr: ['perspectiva', 'observación'],
    },
    {
      id: 'texturas',
      e: '🌀',
      t: 'Reto de texturas',
      mode: 'prompt',
      d: 'Un objeto relleno de una textura sorpresa.',
      tr: ['textura', 'patrón'],
    },
    {
      id: 'planta',
      e: '🌿',
      t: 'Planta del día',
      mode: 'prompt',
      d: 'Una planta (de una margarita a una carnívora rara).',
      tr: ['botánica', 'observación'],
    },
    {
      id: 'pajaro',
      e: '🐦',
      t: 'Pájaro del día',
      mode: 'prompt',
      d: 'Un ave (de un gorrión a un ave del paraíso).',
      tr: ['aves', 'silueta'],
    },
    {
      id: 'plantachar',
      e: '🪴',
      t: 'Planta con personalidad',
      mode: 'prompt',
      d: 'Una planta; dibújala como un personaje con su carácter.',
      tr: ['personaje', 'expresión'],
    },
    {
      id: 'fantasia',
      e: '🐉',
      t: 'Bestiario de fantasía',
      mode: 'prompt',
      d: 'Una criatura de fantasía para diseñar a tu manera.',
      tr: ['fantasía', 'criaturas'],
    },
    {
      id: 'animalrol',
      e: '🦊',
      t: 'Animal con oficio',
      mode: 'prompt',
      d: 'Un animal y un oficio: dibújalo como personaje.',
      tr: ['personaje', 'humor'],
    },
    {
      id: 'paleta',
      e: '🎨',
      t: 'Paleta a ciegas',
      mode: 'prompt',
      d: 'Tres colores y un tema. Solo esos.',
      tr: ['color', 'límites'],
    },
    {
      id: 'cadaver',
      e: '🧩',
      t: 'Cadáver exquisito',
      mode: 'prompt',
      d: 'Cabeza, torso y patas, cada parte en un estilo.',
      tr: ['composición', 'humor'],
    },
    {
      id: 'coleccion',
      e: '🎩',
      t: 'Colección de un tema',
      mode: 'prompt',
      d: 'Un tema para llenar la hoja de variantes.',
      tr: ['ideación', 'diseño'],
    },
    {
      id: 'mapa',
      e: '🗺️',
      t: 'Mapa inventado',
      mode: 'prompt',
      d: 'Un lugar inventado; dibuja su plano.',
      tr: ['composición', 'detalle'],
    },
    {
      id: 'vinetas',
      e: '💬',
      t: 'Mini-historia en 4 viñetas',
      mode: 'prompt',
      d: 'Un comienzo absurdo; termínalo en 4 dibujos.',
      tr: ['narrativa', 'secuencia'],
    },
    {
      id: 'portadas',
      e: '📚',
      t: 'Portadas de tus libros',
      mode: 'prompt',
      d: 'Qué libros dibujar, de memoria.',
      tr: ['memoria visual', 'composición'],
    },
    {
      id: 'gestos',
      e: '⏱️',
      t: 'Garabatos a contrarreloj',
      mode: 'timer',
      d: 'Una tanda de cosas fáciles y pocos segundos para cada una.',
      how: 'La app te lanzará una tanda de ~10 cosas reconocibles (casa, pez, taza, bici...) con un tiempo cortísimo por dibujo, tipo "garabatos en 6 segundos". Dibuja rápido y suelto antes de que suene; pasa a la siguiente. (Con cronómetro — lo activo en la próxima versión.)',
      tr: ['gesto', 'velocidad'],
    },
  ];

  // "estilos3" reuses the "cadaver" builder; map card id -> builder key.
  function builderFor(x) {
    return BUILD[x.build || x.id];
  }

  /* =====================================================================
       SHAPE ENGINE — one base shape, many geometric variations
       ===================================================================== */

  var TAU = Math.PI * 2;
  var CX = 50,
    CY = 50,
    R = 26; // base radius

  function rnd(a, b) {
    return a + Math.random() * (b - a);
  }
  function ri(a, b) {
    return Math.floor(rnd(a, b + 1));
  }
  function pick(a) {
    return a[Math.floor(Math.random() * a.length)];
  }
  function nn(v) {
    return Math.round(v * 10) / 10;
  }

  function smoothClosed(pts) {
    var L = pts.length,
      d = 'M ' + nn(pts[0][0]) + ' ' + nn(pts[0][1]);
    for (var i = 0; i < L; i++) {
      var p0 = pts[(i - 1 + L) % L],
        p1 = pts[i],
        p2 = pts[(i + 1) % L],
        p3 = pts[(i + 2) % L];
      d +=
        ' C ' +
        nn(p1[0] + (p2[0] - p0[0]) / 6) +
        ' ' +
        nn(p1[1] + (p2[1] - p0[1]) / 6) +
        ', ' +
        nn(p2[0] - (p3[0] - p1[0]) / 6) +
        ' ' +
        nn(p2[1] - (p3[1] - p1[1]) / 6) +
        ', ' +
        nn(p2[0]) +
        ' ' +
        nn(p2[1]);
    }
    return d + ' Z';
  }
  function smoothOpen(pts) {
    var L = pts.length;
    if (L < 2) return '';
    var d = 'M ' + nn(pts[0][0]) + ' ' + nn(pts[0][1]);
    for (var i = 0; i < L - 1; i++) {
      var p0 = pts[i - 1 < 0 ? 0 : i - 1],
        p1 = pts[i],
        p2 = pts[i + 1],
        p3 = pts[i + 2 > L - 1 ? L - 1 : i + 2];
      d +=
        ' C ' +
        nn(p1[0] + (p2[0] - p0[0]) / 6) +
        ' ' +
        nn(p1[1] + (p2[1] - p0[1]) / 6) +
        ', ' +
        nn(p2[0] - (p3[0] - p1[0]) / 6) +
        ' ' +
        nn(p2[1] - (p3[1] - p1[1]) / 6) +
        ', ' +
        nn(p2[0]) +
        ' ' +
        nn(p2[1]);
    }
    return d;
  }
  function poly(pts, close) {
    var d = 'M ' + nn(pts[0][0]) + ' ' + nn(pts[0][1]);
    for (var i = 1; i < pts.length; i++)
      d += ' L ' + nn(pts[i][0]) + ' ' + nn(pts[i][1]);
    return close ? d + ' Z' : d;
  }

  // --- renderers: each returns an array of path "d" strings, centred, base size
  var RENDER = {
    cuadrado: function (p) {
      var h = R,
        r = (p.corner || 0) * h;
      var x0 = CX - h,
        y0 = CY - h,
        x1 = CX + h,
        y1 = CY + h;
      return [
        'M ' +
          nn(x0 + r) +
          ' ' +
          y0 +
          ' L ' +
          nn(x1 - r) +
          ' ' +
          y0 +
          ' Q ' +
          x1 +
          ' ' +
          y0 +
          ' ' +
          x1 +
          ' ' +
          nn(y0 + r) +
          ' L ' +
          x1 +
          ' ' +
          nn(y1 - r) +
          ' Q ' +
          x1 +
          ' ' +
          y1 +
          ' ' +
          nn(x1 - r) +
          ' ' +
          y1 +
          ' L ' +
          nn(x0 + r) +
          ' ' +
          y1 +
          ' Q ' +
          x0 +
          ' ' +
          y1 +
          ' ' +
          x0 +
          ' ' +
          nn(y1 - r) +
          ' L ' +
          x0 +
          ' ' +
          nn(y0 + r) +
          ' Q ' +
          x0 +
          ' ' +
          y0 +
          ' ' +
          nn(x0 + r) +
          ' ' +
          y0 +
          ' Z',
      ];
    },
    circulo: function (p) {
      var exp = p.exp || 2,
        pts = [],
        N = 40;
      for (var i = 0; i < N; i++) {
        var a = (i / N) * TAU,
          ca = Math.cos(a),
          sa = Math.sin(a);
        pts.push([
          CX + Math.sign(ca) * Math.pow(Math.abs(ca), 2 / exp) * R,
          CY + Math.sign(sa) * Math.pow(Math.abs(sa), 2 / exp) * R,
        ]);
      }
      return [smoothClosed(pts)];
    },
    triangulo: function () {
      var pts = [],
        base = -Math.PI / 2;
      for (var i = 0; i < 3; i++) {
        var a = base + (i / 3) * TAU;
        pts.push([CX + Math.cos(a) * (R + 4), CY + Math.sin(a) * (R + 4)]);
      }
      return [poly(pts, true)];
    },
    estrella: function (p) {
      var P = p.points || 5,
        inner = R * (p.inner || 0.42),
        pts = [],
        base = -Math.PI / 2;
      for (var i = 0; i < P * 2; i++) {
        var a = base + (i / (P * 2)) * TAU,
          rr = i % 2 === 0 ? R + 4 : inner;
        pts.push([CX + Math.cos(a) * rr, CY + Math.sin(a) * rr]);
      }
      return [poly(pts, true)];
    },
    // like a starfish: same points as a star but the arms curve
    estrellamar: function (p) {
      var P = p.points || 5,
        inner = R * (p.inner || 0.46),
        pts = [],
        base = -Math.PI / 2;
      for (var i = 0; i < P * 2; i++) {
        var a = base + (i / (P * 2)) * TAU,
          rr = i % 2 === 0 ? R + 3 : inner;
        pts.push([CX + Math.cos(a) * rr, CY + Math.sin(a) * rr]);
      }
      return [smoothClosed(pts)];
    },
    // an organic blob / mancha: a wobbly closed loop
    blob: function (p) {
      var N = p.lobes || 7,
        pts = [];
      for (var i = 0; i < N; i++) {
        var a = (i / N) * TAU + rnd(-0.12, 0.12),
          rr = R * rnd(0.66, 1.16);
        pts.push([CX + Math.cos(a) * rr, CY + Math.sin(a) * rr]);
      }
      return [smoothClosed(pts)];
    },
    gota: function (p) {
      var w = 17 * (p.fat || 1),
        lean = p.lean || 0;
      return [
        'M ' +
          nn(CX + lean) +
          ' ' +
          (CY - R) +
          ' C ' +
          nn(CX + w) +
          ' ' +
          nn(CY - R * 0.5) +
          ' ' +
          nn(CX + w) +
          ' ' +
          nn(CY + R * 0.75) +
          ' ' +
          CX +
          ' ' +
          nn(CY + R * 0.75) +
          ' C ' +
          nn(CX - w) +
          ' ' +
          nn(CY + R * 0.75) +
          ' ' +
          nn(CX - w) +
          ' ' +
          nn(CY - R * 0.5) +
          ' ' +
          nn(CX + lean) +
          ' ' +
          (CY - R) +
          ' Z',
      ];
    },
    onda: function (p) {
      var cyc = p.cycles || 2,
        amp = p.amp || 9,
        N = 40,
        ph = p.phase || 0,
        pts = [];
      for (var i = 0; i <= N; i++) {
        var t = i / N;
        pts.push([CX - R + t * 2 * R, CY + Math.sin(ph + t * TAU * cyc) * amp]);
      }
      return [smoothOpen(pts)];
    },
    espiral: function (p) {
      var turns = p.turns || 2.6,
        dir = p.dir || 1,
        N = Math.round(turns * 22),
        pts = [];
      for (var i = 0; i <= N; i++) {
        var t = i / N,
          a = -Math.PI / 2 + dir * t * turns * TAU;
        pts.push([CX + Math.cos(a) * t * R, CY + Math.sin(a) * t * R]);
      }
      return [smoothOpen(pts)];
    },
    rizo: function (p) {
      var segs = p.segs || 5,
        path = p.path;
      if (path) return [path]; // cached
      var x = rnd(CX - 8, CX + 8),
        y = rnd(CY - 8, CY + 8),
        reach = 15,
        d = 'M ' + nn(x) + ' ' + nn(y);
      function cl(v) {
        return Math.max(CX - R, Math.min(CX + R, v));
      }
      for (var i = 0; i < segs; i++) {
        var c1x = cl(x + rnd(-reach, reach)),
          c1y = cl(y + rnd(-reach, reach)),
          c2x = cl(x + rnd(-reach, reach)),
          c2y = cl(y + rnd(-reach, reach));
        x = cl(x + rnd(-reach, reach));
        y = cl(y + rnd(-reach, reach));
        d +=
          ' C ' +
          nn(c1x) +
          ' ' +
          nn(c1y) +
          ' ' +
          nn(c2x) +
          ' ' +
          nn(c2y) +
          ' ' +
          nn(x) +
          ' ' +
          nn(y);
      }
      p.path = d;
      return [d];
    },
    bucles: function (p) {
      var count = p.count || 3,
        h = p.h || 18,
        dir = p.dir2 || 1,
        width = 2 * R,
        step = width / count,
        x = CX - R,
        d = 'M ' + nn(x) + ' ' + CY;
      for (var i = 0; i < count; i++) {
        var nx = x + step;
        d +=
          ' C ' +
          nn(x + step * 0.15) +
          ' ' +
          nn(CY - h * dir) +
          ' ' +
          nn(x + step * 0.85) +
          ' ' +
          nn(CY - h * dir) +
          ' ' +
          nn(nx) +
          ' ' +
          CY;
        x = nx;
      }
      return [d];
    },
    linea: function (p) {
      var len = p.len || 46,
        bend = p.bend || 0,
        x0 = CX - len / 2,
        x1 = CX + len / 2,
        out = [];
      function seg(y) {
        return bend
          ? 'M ' +
              nn(x0) +
              ' ' +
              nn(y) +
              ' Q ' +
              CX +
              ' ' +
              nn(y - bend) +
              ' ' +
              nn(x1) +
              ' ' +
              nn(y)
          : 'M ' + nn(x0) + ' ' + nn(y) + ' L ' + nn(x1) + ' ' + nn(y);
      }
      if (p.double) {
        out.push(seg(CY - 7));
        out.push(seg(CY + 7));
      } else out.push(seg(CY));
      return out;
    },
  };

  // canonical family params per shape
  function baseParams(id) {
    switch (id) {
      case 'cuadrado':
        return { corner: 0.12 };
      case 'circulo':
        return { exp: 2 };
      case 'redondeada':
        return { exp: 3.4, id: 'circulo' };
      case 'triangulo':
        return {};
      case 'estrella':
        return { points: 5, inner: 0.42 };
      case 'estrellamar':
        return { points: ri(5, 6), inner: 0.46 };
      case 'blob':
        return { lobes: ri(6, 9) };
      case 'gota':
        return { fat: 1, lean: 0 };
      case 'onda':
        return { cycles: 2, amp: 9, phase: 0 };
      case 'espiral':
        return { turns: 2.6, dir: 1 };
      case 'rizo':
        return { segs: 5 };
      case 'bucles':
        return { count: 3, h: 18, dir2: 1 };
      case 'linea':
        return { len: 46, bend: 0, double: false };
      default:
        return {};
    }
  }

  var SHAPE_NAMES = {
    cuadrado: { art: 'este', sg: 'cuadrado', pl: 'cuadrados' },
    circulo: { art: 'este', sg: 'círculo', pl: 'círculos' },
    redondeada: {
      art: 'esta',
      sg: 'forma redondeada',
      pl: 'formas redondeadas',
    },
    triangulo: { art: 'este', sg: 'triángulo', pl: 'triángulos' },
    estrella: { art: 'esta', sg: 'estrella', pl: 'estrellas' },
    estrellamar: { art: 'esta', sg: 'estrella de mar', pl: 'estrellas de mar' },
    blob: { art: 'esta', sg: 'mancha', pl: 'manchas' },
    gota: { art: 'esta', sg: 'gota', pl: 'gotas' },
    onda: { art: 'esta', sg: 'onda', pl: 'ondas' },
    espiral: { art: 'esta', sg: 'espiral', pl: 'espirales' },
    rizo: { art: 'este', sg: 'rizo', pl: 'rizos' },
    bucles: { art: 'estos', sg: 'bucles', pl: 'bucles' },
    linea: { art: 'esta', sg: 'línea', pl: 'líneas' },
  };

  // Every shape is equally likely — pure random variety, no difficulty ramp.
  var ALL_SHAPES = [
    'cuadrado',
    'circulo',
    'redondeada',
    'triangulo',
    'estrella',
    'estrellamar',
    'blob',
    'gota',
    'onda',
    'espiral',
    'rizo',
    'bucles',
    'linea',
  ];

  // Which families are closed loops (can be filled or hold shapes inside).
  // "redondeada" renders as "circulo", so it's covered by circulo.
  var CLOSED = {
    cuadrado: 1,
    circulo: 1,
    triangulo: 1,
    estrella: 1,
    estrellamar: 1,
    blob: 1,
    gota: 1,
  };

  // family-specific "style" modifiers mutate the shape params (fp)
  var STYLE = {
    cuadrado: [
      {
        l: 'con esquinas redondeadas',
        f: function (t, fp) {
          fp.corner = 0.4;
        },
      },
      {
        l: 'afilada',
        f: function (t, fp) {
          fp.corner = 0;
        },
      },
    ],
    redondeada: [
      {
        l: 'más cuadrada',
        f: function (t, fp) {
          fp.exp += 2;
        },
      },
      {
        l: 'más redonda',
        f: function (t, fp) {
          fp.exp = Math.max(2, fp.exp - 1);
        },
      },
    ],
    estrella: [
      {
        l: 'con más puntas',
        f: function (t, fp) {
          fp.points += ri(1, 2);
        },
      },
      {
        l: 'con menos puntas',
        f: function (t, fp) {
          fp.points = Math.max(4, fp.points - 1);
        },
      },
      {
        l: 'puntiaguda',
        f: function (t, fp) {
          fp.inner *= 0.6;
        },
      },
      {
        l: 'regordeta',
        f: function (t, fp) {
          fp.inner = Math.min(0.8, fp.inner * 1.6);
        },
      },
    ],
    espiral: [
      {
        l: 'más apretada',
        f: function (t, fp) {
          fp.turns += 1.3;
        },
      },
      {
        l: 'más suelta',
        f: function (t, fp) {
          fp.turns = Math.max(1.5, fp.turns - 0.9);
        },
      },
      {
        l: 'al revés',
        f: function (t, fp) {
          fp.dir *= -1;
        },
      },
    ],
    onda: [
      {
        l: 'más abierta',
        f: function (t, fp) {
          fp.cycles = Math.max(1, fp.cycles - 0.8);
        },
      },
      {
        l: 'más ondulada',
        f: function (t, fp) {
          fp.cycles += 1.3;
        },
      },
      {
        l: 'más marcada',
        f: function (t, fp) {
          fp.amp *= 1.5;
        },
      },
      {
        l: 'más suave',
        f: function (t, fp) {
          fp.amp *= 0.55;
        },
      },
    ],
    gota: [
      {
        l: 'gordita',
        f: function (t, fp) {
          fp.fat *= 1.4;
        },
      },
      {
        l: 'finita',
        f: function (t, fp) {
          fp.fat *= 0.62;
        },
      },
      {
        l: 'ladeada',
        f: function (t, fp) {
          fp.lean += rnd(5, 10) * (Math.random() < 0.5 ? 1 : -1);
        },
      },
    ],
    rizo: [
      {
        l: 'más enredada',
        f: function (t, fp) {
          fp.segs += 2;
        },
      },
      {
        l: 'más simple',
        f: function (t, fp) {
          fp.segs = Math.max(3, fp.segs - 1);
        },
      },
    ],
    bucles: [
      {
        l: 'con más bucles',
        f: function (t, fp) {
          fp.count += 1;
        },
      },
      {
        l: 'con menos bucles',
        f: function (t, fp) {
          fp.count = Math.max(2, fp.count - 1);
        },
      },
      {
        l: 'más altos',
        f: function (t, fp) {
          fp.h *= 1.4;
        },
      },
    ],
    linea: [
      {
        l: 'más larga',
        f: function (t, fp) {
          fp.len = Math.min(52, fp.len * 1.35);
        },
      },
      {
        l: 'más corta',
        f: function (t, fp) {
          fp.len *= 0.55;
        },
      },
      {
        l: 'curvada',
        f: function (t, fp) {
          fp.bend = rnd(8, 16) * (Math.random() < 0.5 ? 1 : -1);
        },
      },
      {
        l: 'doble',
        f: function (t, fp) {
          fp.double = true;
        },
      },
    ],
    triangulo: [
      {
        l: 'puntiaguda',
        f: function (t) {
          t.sy *= 1.4;
          t.sx *= 0.85;
        },
      },
      {
        l: 'tumbada',
        f: function (t) {
          t.rot += Math.PI / 2;
        },
      },
    ],
    estrellamar: [
      {
        l: 'con más brazos',
        f: function (t, fp) {
          fp.points += 1;
        },
      },
      {
        l: 'con menos brazos',
        f: function (t, fp) {
          fp.points = Math.max(4, fp.points - 1);
        },
      },
      {
        l: 'de brazos largos',
        f: function (t, fp) {
          fp.inner *= 0.7;
        },
      },
    ],
    blob: [
      {
        l: 'más lobulada',
        f: function (t, fp) {
          fp.lobes += 2;
        },
      },
      {
        l: 'más redonda',
        f: function (t, fp) {
          fp.lobes = Math.max(5, fp.lobes - 1);
        },
      },
    ],
    circulo: [],
  };

  // --- small decorations that give a form character ------------------

  // A little circle as an SVG path (two half-arcs).
  function smallCircle(cx, cy, rr) {
    return (
      'M ' +
      nn(cx - rr) +
      ' ' +
      nn(cy) +
      ' a ' +
      nn(rr) +
      ' ' +
      nn(rr) +
      ' 0 1 0 ' +
      nn(rr * 2) +
      ' 0' +
      ' a ' +
      nn(rr) +
      ' ' +
      nn(rr) +
      ' 0 1 0 ' +
      nn(-rr * 2) +
      ' 0 Z'
    );
  }
  // A tiny organic blob.
  function smallBlob(cx, cy, rr) {
    var N = ri(5, 7),
      pts = [];
    for (var i = 0; i < N; i++) {
      var a = (i / N) * TAU,
        r2 = rr * rnd(0.7, 1.2);
      pts.push([cx + Math.cos(a) * r2, cy + Math.sin(a) * r2]);
    }
    return smoothClosed(pts);
  }
  // A handful of little shapes scattered inside the main form.
  function innerCluster() {
    var out = [],
      n = ri(2, 4);
    for (var i = 0; i < n; i++) {
      var a = rnd(0, TAU),
        dist = rnd(0, R * 0.52),
        x = CX + Math.cos(a) * dist,
        y = CY + Math.sin(a) * dist,
        rr = rnd(3.2, 6.5),
        d = Math.random() < 0.5 ? smallCircle(x, y, rr) : smallBlob(x, y, rr);
      out.push({ d: d, fill: Math.random() < 0.5 });
    }
    return out;
  }
  // Short trailing strokes beside the form, to suggest movement/direction.
  function motionDeco() {
    var out = [],
      n = ri(2, 3),
      side = Math.random() < 0.5 ? -1 : 1, // trailing left or right
      slope = rnd(-8, 8), // ascending / descending tilt
      gap = 8,
      x1 = CX + side * (R + 3), // near edge of the form
      x0 = x1 + side * rnd(9, 14), // reaches outward
      y = CY - ((n - 1) * gap) / 2;
    for (var i = 0; i < n; i++) {
      var yy = y + i * gap;
      out.push({
        motion: true,
        d:
          'M ' +
          nn(x0) +
          ' ' +
          nn(yy - slope) +
          ' Q ' +
          nn((x0 + x1) / 2) +
          ' ' +
          nn(yy - slope / 2) +
          ' ' +
          nn(x1) +
          ' ' +
          nn(yy),
      });
    }
    return out;
  }

  // Build one creative, randomly-varied instance of a shape.
  // No difficulty scaling — each is just a fresh, playful form, and a
  // form can be a plain outline, a filled mancha, hold little shapes
  // inside, or carry motion marks.
  function makeForm(baseId) {
    var fp = baseParams(baseId);
    var renderId = fp.id || baseId; // "redondeada" renders as circulo
    var t = { s: 1, sx: 1, sy: 1, rot: 0 };

    // random orientation
    if (Math.random() < 0.78) t.rot = rnd(-Math.PI, Math.PI);
    // random proportions (kept readable)
    if (Math.random() < 0.5) {
      var pr = rnd(0.75, 1.3);
      if (Math.random() < 0.5) t.sx = pr;
      else t.sy = pr;
    }
    // gentle size variety — never so small it becomes a dot
    t.s = rnd(0.82, 1.12);
    // 0–2 character tweaks so the same family keeps surprising
    var style = STYLE[baseId] || [];
    if (style.length) {
      var reps = Math.random() < 0.55 ? 1 : Math.random() < 0.5 ? 2 : 0;
      for (var i = 0; i < reps; i++) pick(style).f(t, fp);
    }

    // clamp so it always fits the canvas nicely
    var big = t.s * Math.max(t.sx, t.sy);
    if (big > 1.35) t.s *= 1.35 / big;
    var small = t.s * Math.min(t.sx, t.sy);
    if (small < 0.62) t.s *= 0.62 / small;

    var layers = RENDER[renderId](fp).map(function (d) {
      return { d: d };
    });
    var closed = !!CLOSED[renderId];

    // sometimes the whole form is a solid mancha
    if (closed && Math.random() < 0.42) {
      layers.forEach(function (L) {
        L.fill = true;
      });
    }
    // sometimes it holds a few little shapes inside
    if (closed && Math.random() < 0.3) {
      layers = layers.concat(innerCluster());
    }
    // sometimes it carries trailing marks that give it movement
    var deco = Math.random() < 0.26 ? motionDeco() : [];

    var rotDeg = (t.rot * 180) / Math.PI;
    return {
      layers: layers,
      deco: deco,
      transform:
        'translate(50 50) rotate(' +
        nn(rotDeg) +
        ') scale(' +
        (t.s * t.sx).toFixed(3) +
        ' ' +
        (t.s * t.sy).toFixed(3) +
        ') translate(-50 -50)',
    };
  }

  function layerPath(L) {
    if (L.motion)
      return '<path d="' + L.d + '" class="motion" style="stroke-width:1.7"/>';
    return '<path d="' + L.d + '"' + (L.fill ? ' class="fill"' : '') + '/>';
  }
  function shapeSVG(v) {
    // motion marks sit behind the form; the form (and its inner shapes) on top
    var deco =
      v.deco && v.deco.length
        ? '<g>' + v.deco.map(layerPath).join('') + '</g>'
        : '';
    var shape =
      '<g transform="' +
      v.transform +
      '">' +
      v.layers.map(layerPath).join('') +
      '</g>';
    return (
      '<svg class="shape" viewBox="0 0 100 100" aria-hidden="true">' +
      deco +
      shape +
      '</svg>'
    );
  }

  /* =====================================================================
       ICONS (inline)
       ===================================================================== */
  var I = {
    chevron:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
    shuffle:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 4h3v3"/><path d="m14 20 7-7"/><path d="M3 4l4 4"/><path d="M18 20h3v-3"/><path d="M3 20 21 4"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    unlock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 7.5-2.3"/></svg>',
    spark:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',
    dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.3" fill="currentColor"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    refresh:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
    chevronR:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    timer:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M9 2h6"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    heartFull:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21 4.2 13.4l-1-1a5.5 5.5 0 0 1 7.8-7.8l1 1 1-1a5.5 5.5 0 0 1 7.8 7.8l-1 1z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    pencil:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  };

  /* =====================================================================
       STATE
       ===================================================================== */
  var S = {
    screen: 'home',
    section: 'casa', // casa | ejercicios | yo
    detailId: null,
    promptId: null,
    promptData: null,
    homeScroll: 0, // restored when you come back from an exercise
    tStage: 'intro', // timer: 'intro' | 'run' | 'done'
    tDur: 8, // seconds per drawing
    tItems: [],
    tIdx: 0,
    tLeft: 8,
    baseId: null,
    current: null, // the shape to fill your page with
    prompt: null, // revealed only after you've filled your page
  };

  function pagesDone() {
    try {
      return parseInt(localStorage.getItem('taller_paginas') || '0', 10) || 0;
    } catch (e) {
      return 0;
    }
  }
  function bumpPages() {
    try {
      localStorage.setItem('taller_paginas', String(pagesDone() + 1));
    } catch (e) {}
  }

  // Favourites: save a generated prompt to revisit in the Favoritos tab.
  function getFavs() {
    try {
      return JSON.parse(localStorage.getItem('taller_favs') || '[]');
    } catch (e) {
      return [];
    }
  }
  function setFavs(a) {
    try {
      localStorage.setItem('taller_favs', JSON.stringify(a));
    } catch (e) {}
  }
  function favSig() {
    return (
      S.promptId + '|' + (S.promptData ? S.promptData.blocks.join('') : '')
    );
  }
  function isFav() {
    var s = favSig();
    return getFavs().some(function (f) {
      return f.sig === s;
    });
  }
  function toggleFav() {
    if (!S.promptData) return;
    var favs = getFavs(),
      s = favSig();
    var i = -1;
    for (var k = 0; k < favs.length; k++)
      if (favs[k].sig === s) {
        i = k;
        break;
      }
    if (i >= 0) {
      favs.splice(i, 1);
    } else {
      var x = findEx(S.promptId) || {};
      favs.unshift({
        sig: s,
        ts: Date.now(),
        id: S.promptId,
        t: x.t,
        e: x.e,
        instr: S.promptData.instr,
        html: S.promptData.blocks.join(''),
      });
    }
    setFavs(favs);
  }

  function newBase(avoid) {
    var id;
    do {
      id = pick(ALL_SHAPES);
    } while (id === avoid);
    return id;
  }

  // Hand over one fresh shape; hide the prompt until she asks for it.
  function newForm(avoid) {
    S.baseId = newBase(avoid || null);
    S.current = makeForm(S.baseId);
    S.prompt = null;
  }

  function startExercise() {
    S.screen = 'exercise';
    newForm(null);
    render();
  }

  /* =====================================================================
       VIEWS
       ===================================================================== */
  function el(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.firstElementChild;
  }

  function findEx(id) {
    for (var i = 0; i < EXERCISES.length; i++)
      if (EXERCISES[i].id === id) return EXERCISES[i];
    return null;
  }

  // Full-width horizontal card, so a long list stays easy to scan.
  function exCard(x) {
    var btn = '<span class="pill-btn open">' + I.chevronR + '</span>';
    var chips = (x.tr || [])
      .slice(0, 2)
      .map(function (c) {
        return '<span class="mini-chip">' + c + '</span>';
      })
      .join('');
    return (
      '<button class="ex" data-open="' +
      x.id +
      '">' +
      '<span class="ex-ic">' +
      x.e +
      '</span>' +
      '<span class="ex-body"><span class="ex-t">' +
      x.t +
      '</span>' +
      '<span class="ex-d">' +
      x.d +
      '</span>' +
      '<span class="ex-chips">' +
      chips +
      '</span></span>' +
      btn +
      '</button>'
    );
  }

  function homeView() {
    var header = '<div class="top"><div class="brand">Mi taller</div></div>';
    var body =
      S.section === 'ejercicios'
        ? ejerciciosView()
        : S.section === 'yo'
        ? yoView()
        : casaView();
    return header + body;
  }

  function casaView() {
    var pages = pagesDone(),
      favN = getFavs().length;
    return (
      '<div class="casa">' +
      '<div class="stat-row">' +
      '<div class="stat"><span class="stat-n">' +
      pages +
      '</span><span class="stat-l">🔥 tandas</span></div>' +
      '<div class="stat"><span class="stat-n">' +
      favN +
      '</span><span class="stat-l">❤️ favoritos</span></div>' +
      '</div>' +
      '<div class="casa-cta">' +
      '<button class="hero big" data-surprise="1"><span class="badge">' +
      I.shuffle +
      '</span>' +
      '<div><h2>¿Bloqueada?</h2><p>Dame un ejercicio al azar y a dibujar</p></div></button>' +
      '<button class="nudge" data-goej="1"><span>Ver los ' +
      EXERCISES.length +
      ' ejercicios</span>' +
      I.chevronR +
      '</button>' +
      '</div></div>'
    );
  }

  function ejerciciosView() {
    return (
      '<h1 class="section-title">Ejercicios</h1>' +
      '<div class="list">' +
      EXERCISES.map(exCard).join('') +
      '</div>'
    );
  }

  function yoView() {
    var pages = pagesDone(),
      favs = getFavs();
    return (
      '<h1 class="section-title">Tú</h1>' +
      '<div class="racha-card"><span class="racha-n">' +
      pages +
      '</span>' +
      '<span class="racha-l">' +
      (pages === 1 ? 'tanda completada' : 'tandas completadas') +
      '</span>' +
      '<span class="racha-sub">Dibuja un poco cada día 🔥</span></div>' +
      '<h2 class="sub-h">Tus favoritos</h2>' +
      (favs.length
        ? '<div class="fav-list">' + favs.map(favCard).join('') + '</div>'
        : emptyState(
            '❤️',
            'Aún no hay favoritos',
            'Cuando un prompt te guste, pulsa "Favorito" y aparecerá aquí.',
          ))
    );
  }

  // Interactive prompt screen: the app hands you something, "Otra" reshuffles.
  function promptView(id) {
    var x = findEx(id) || {};
    var data = S.promptData || { instr: '', blocks: [] };
    return (
      '<div class="ex-top"><button class="back" data-back="1">' +
      I.back +
      '</button>' +
      '<h1 class="ex-title">' +
      x.t +
      '</h1></div>' +
      '<p class="lead">' +
      data.instr +
      '</p>' +
      '<div class="prompt-card paper">' +
      data.blocks.join('') +
      '</div>' +
      '<div class="actions">' +
      '<button class="btn ghost" data-fav="1">' +
      (isFav() ? I.heartFull + ' Guardado' : I.heart + ' Favorito') +
      '</button>' +
      '<button class="btn primary" data-another="1">' +
      I.dice +
      ' Otra</button></div>'
    );
  }

  // Info screen (fallback).
  function detailView(id) {
    var x = findEx(id) || {};
    return (
      '<div class="ex-top"><button class="back" data-back="1">' +
      I.back +
      '</button>' +
      '<h1 class="ex-title">Ejercicio</h1></div>' +
      '<div class="detail">' +
      '<div class="detail-emoji">' +
      x.e +
      '</div>' +
      '<h2 class="detail-title">' +
      x.t +
      '</h2>' +
      '<span class="kind-badge stim">La app te da el estímulo</span>' +
      '<p class="detail-how">' +
      (x.how || x.d) +
      '</p>' +
      '<div class="chips center">' +
      (x.tr || [])
        .map(function (c) {
          return '<span class="chip">' + c + '</span>';
        })
        .join('') +
      '</div>' +
      '</div>'
    );
  }

  /* ---- timer exercise (Garabatos a contrarreloj) ---- */
  var timerInt = null;
  var TOTAL = 10;
  function clearTimer() {
    if (timerInt) {
      clearInterval(timerInt);
      timerInt = null;
    }
  }

  function startRun() {
    clearTimer();
    S.tItems = sample(DRAW_THINGS, TOTAL);
    S.tIdx = 0;
    S.tLeft = S.tDur;
    S.tStage = 'run';
    render();
    timerInt = setInterval(function () {
      S.tLeft -= 0.1;
      if (S.tLeft <= 0) {
        timerAdvance();
      } else {
        var bar = document.getElementById('tbar');
        if (bar) bar.style.width = (Math.max(0, S.tLeft) / S.tDur) * 100 + '%';
        var sec = document.getElementById('tsec');
        if (sec) sec.textContent = Math.max(0, Math.ceil(S.tLeft)) + 's';
      }
    }, 100);
  }
  function timerAdvance() {
    S.tIdx++;
    if (S.tIdx >= S.tItems.length) {
      clearTimer();
      S.tStage = 'done';
      bumpPages();
      render();
    } else {
      S.tLeft = S.tDur;
      render();
    }
  }

  function timerView() {
    var head =
      '<div class="ex-top"><button class="back" data-back="1">' +
      I.back +
      '</button>' +
      '<h1 class="ex-title">Garabatos a contrarreloj</h1></div>';

    if (S.tStage === 'intro') {
      var speeds = [
        ['6', 'Relámpago'],
        ['8', 'Rápido'],
        ['12', 'Tranqui'],
      ];
      return (
        head +
        '<p class="lead">Una tanda de ' +
        TOTAL +
        ' dibujos rápidos, pocos segundos cada uno. ' +
        'Suelta la mano y no te lo pienses: cuando suene, al siguiente.</p>' +
        '<div class="selectors"><div class="seg"><span class="seg-label">Ritmo</span>' +
        speeds
          .map(function (o) {
            return (
              '<button data-tdur="' +
              o[0] +
              '" class="' +
              (String(S.tDur) === o[0] ? 'on' : '') +
              '">' +
              o[1] +
              '</button>'
            );
          })
          .join('') +
        '</div></div>' +
        '<div class="prompt-card paper"><div class="pblock"><span class="pbig">' +
        TOTAL +
        ' dibujos</span>' +
        '<span class="pl">' +
        S.tDur +
        ' segundos cada uno</span></div></div>' +
        '<div class="actions"><button class="btn primary" data-tstart="1">' +
        I.timer +
        ' Empezar</button></div>'
      );
    }

    if (S.tStage === 'done') {
      return (
        head +
        '<div class="detail"><div class="detail-emoji">✅</div>' +
        '<h2 class="detail-title">¡Tanda completa!</h2>' +
        '<p class="detail-how">' +
        TOTAL +
        ' garabatos en el bote. Repetir a menudo es lo que suelta la mano.</p></div>' +
        '<div class="actions"><button class="btn primary" data-tstart="1">' +
        I.refresh +
        ' Otra tanda</button></div>'
      );
    }

    // run
    var item = S.tItems[S.tIdx] || ['', ''];
    return (
      head +
      '<div class="timer-head"><span>' +
      (S.tIdx + 1) +
      ' / ' +
      S.tItems.length +
      '</span>' +
      '<span id="tsec">' +
      Math.ceil(S.tLeft) +
      's</span></div>' +
      '<div class="tbar-track"><div class="tbar" id="tbar" style="width:' +
      (S.tLeft / S.tDur) * 100 +
      '%"></div></div>' +
      '<div class="prompt-card paper" style="margin-top:14px">' +
      pBig(item[0], item[1]) +
      '</div>' +
      '<div class="actions"><button class="btn primary" data-tskip="1">Saltar ' +
      I.chevronR +
      '</button></div>'
    );
  }

  function emptyState(e, h, p) {
    return (
      '<div class="empty-state"><div class="e">' +
      e +
      '</div><h2>' +
      h +
      '</h2><p>' +
      p +
      '</p></div>'
    );
  }

  function favCard(f) {
    return (
      '<div class="fav">' +
      '<div class="fav-top"><span class="fav-ic">' +
      (f.e || '❤️') +
      '</span>' +
      '<span class="fav-t">' +
      (f.t || 'Prompt') +
      '</span>' +
      '<button class="fav-del" data-favdel="' +
      f.ts +
      '" aria-label="Quitar">' +
      I.x +
      '</button></div>' +
      '<div class="fav-body">' +
      f.html +
      '</div>' +
      '</div>'
    );
  }

  function seg(label, key, opts) {
    return (
      '<div class="seg"><span class="seg-label">' +
      label +
      '</span>' +
      opts
        .map(function (o) {
          return (
            '<button data-' +
            key +
            '="' +
            o.v +
            '" class="' +
            (String(S[key]) === String(o.v) ? 'on' : '') +
            '">' +
            o.t +
            '</button>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  function levelDots(n) {
    var s = '';
    for (var i = 1; i <= 5; i++)
      s += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
    return s;
  }

  function exerciseView() {
    var nm = SHAPE_NAMES[S.baseId] || {
      art: 'esta',
      sg: 'forma',
      pl: 'formas',
    };
    var head =
      '<div class="ex-top"><button class="back" data-back="1">' +
      I.back +
      '</button>' +
      '<h1 class="ex-title">Formas y prompts</h1></div>';

    if (S.prompt) return head + prizeView(nm);

    var stage =
      '<div class="stage"><div class="stage-canvas paper">' +
      shapeSVG(S.current) +
      '</div></div>';

    var lead =
      '<p class="lead">Rellena tu hoja con esta forma, repitiéndola a tu manera. ' +
      'Cuando la tengas llena, pide el prompt.</p>';

    var actions =
      '<div class="actions">' +
      '<button class="btn ghost" data-reroll="1">' +
      I.dice +
      ' Otra forma</button>' +
      '<button class="btn primary" data-reveal="1">' +
      I.unlock +
      ' Dame el prompt</button></div>';

    return head + lead + stage + actions;
  }

  function prizeView(nm) {
    var p = S.prompt;
    return (
      '<div class="reveal"><div class="prize">' +
      '<div class="unlock-ic">' +
      I.unlock +
      '</div>' +
      '<p class="eyebrow">¡Prompt desbloqueado! Ahora dibuja</p>' +
      '<span class="emoji">' +
      p[0] +
      '</span>' +
      '<h2>' +
      p[1] +
      '</h2>' +
      '<p>Convierte tu hoja de ' +
      nm.pl +
      ' en ' +
      p[1] +
      '. Cada forma, un dibujo distinto.</p>' +
      '</div>' +
      '<div class="actions" style="margin-top:20px">' +
      '<button class="btn primary" data-restart="1">' +
      I.refresh +
      ' Otra ronda</button></div></div>'
    );
  }

  function navView() {
    var home = S.screen === 'home';
    var items = [
      ['home', 'Casa', I.home, home && S.section === 'casa'],
      ['spark', 'Ejercicios', I.spark, home && S.section === 'ejercicios'],
      ['shuffle', 'Aleatorio', I.shuffle, false],
      ['user', 'Yo', I.user, home && S.section === 'yo'],
    ];
    return (
      '<nav class="nav"><div class="nav-inner">' +
      items
        .map(function (it) {
          return (
            '<button class="' +
            (it[3] ? 'on' : '') +
            '" data-nav="' +
            it[0] +
            '">' +
            it[2] +
            '<span>' +
            it[1] +
            '</span></button>'
          );
        })
        .join('') +
      '</div></nav>'
    );
  }

  /* =====================================================================
       RENDER + EVENTS
       ===================================================================== */
  var root = document.getElementById('root');

  // Render, then restore scroll: top for a fresh screen, or the saved
  // home position when returning home (so you don't lose your place).
  function render() {
    var toHome = S.screen === 'home';
    var inner = toHome
      ? homeView()
      : S.screen === 'detail'
      ? detailView(S.detailId)
      : S.screen === 'prompt'
      ? promptView(S.promptId)
      : S.screen === 'timer'
      ? timerView()
      : exerciseView();
    root.innerHTML = '<div class="app">' + inner + '</div>' + navView();
    window.scrollTo(0, toHome ? S.homeScroll || 0 : 0);
  }

  function openExercise(id) {
    if (S.screen === 'home') S.homeScroll = window.scrollY; // remember place
    clearTimer();
    var x = findEx(id);
    if (!x) return;
    if (x.mode === 'formas') {
      startExercise();
      return;
    }
    if (x.mode === 'timer') {
      S.screen = 'timer';
      S.tStage = 'intro';
      render();
      return;
    }
    if (x.mode === 'prompt') {
      S.screen = 'prompt';
      S.promptId = id;
      S.promptData = builderFor(x)();
      render();
      return;
    }
    S.screen = 'detail';
    S.detailId = id;
    render();
  }

  // Back returns to the same home section you left (scroll restored).
  function goHome() {
    clearTimer();
    S.screen = 'home';
    render();
  }

  function goSection(sec) {
    clearTimer();
    S.screen = 'home';
    S.section = sec;
    S.homeScroll = 0;
    render();
  }

  root.addEventListener('click', function (ev) {
    var t = ev.target.closest(
      '[data-open],[data-surprise],[data-goej],[data-back],[data-reroll],[data-reveal],[data-restart],[data-another],[data-fav],[data-favdel],[data-tstart],[data-tdur],[data-tskip],[data-nav]',
    );
    if (!t) return;
    var d = t.dataset;

    if (d.open) {
      openExercise(d.open);
      return;
    }
    if (d.surprise) {
      openExercise(pick(EXERCISES).id);
      return;
    }
    if (d.goej) {
      goSection('ejercicios');
      return;
    }
    if (d.back) {
      goHome();
      return;
    }
    if (d.fav) {
      toggleFav();
      render();
      return;
    }
    if (d.favdel) {
      var favs = getFavs().filter(function (f) {
        return String(f.ts) !== String(d.favdel);
      });
      setFavs(favs);
      render();
      return;
    }
    if (d.another) {
      var x = findEx(S.promptId);
      if (x) S.promptData = builderFor(x)();
      render();
      return;
    }
    if (d.tdur) {
      S.tDur = parseInt(d.tdur, 10);
      render();
      return;
    }
    if (d.tstart) {
      startRun();
      return;
    }
    if (d.tskip) {
      timerAdvance();
      return;
    }
    if (d.reroll) {
      newForm(S.baseId);
      render();
      return;
    }
    if (d.reveal) {
      S.prompt = pick(PROMPTS);
      bumpPages();
      render();
      return;
    }
    if (d.restart) {
      newForm(S.baseId);
      render();
      return;
    }

    if (d.nav) {
      if (d.nav === 'shuffle') {
        openExercise(pick(EXERCISES).id);
        return;
      }
      goSection(
        d.nav === 'spark' ? 'ejercicios' : d.nav === 'user' ? 'yo' : 'casa',
      );
      return;
    }
  });

  render();
  return clearTimer;
}
