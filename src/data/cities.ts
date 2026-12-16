// Datos de cada localidad. Para añadir una ciudad nueva, copia el bloque de Santander,
// cambia nombre, coordenadas y guiños locales, y crea su página.

export interface FaqItem {
  question: string;
  answer: string;
}

export interface City {
  /** Nombre tal y como se muestra: «Santander». */
  name: string;
  /** Trozo de la dirección: sacoparaguas.es/<slug> (cuando haya varias ciudades). */
  slug: string;
  latitude: number;
  longitude: number;
  timezone: string;
  /** Un sitio conocido de la ciudad para los guiños: «antes de llegar a Puertochico». */
  landmark: string;
  /** Preguntas propias de la ciudad; van después de las comunes. */
  localFaq: FaqItem[];
}

export const santander: City = {
  name: 'Santander',
  slug: 'santander',
  latitude: 43.4623,
  longitude: -3.80998,
  timezone: 'Europe/Madrid',
  landmark: 'Puertochico',
  localFaq: [
    {
      question: '¿Qué es el viento sur?',
      answer:
        'Ese viento cálido que nos deja a 25 grados en noviembre. Casi nunca trae lluvia, pero sí rachas muy fuertes.',
    },
    {
      question: '¿Qué es una galerna?',
      answer:
        'Un golpe de viento del noroeste que llega de repente tras un día de calor, sobre todo en primavera y verano. Baja la temperatura y el mar se pone bravo en minutos.',
    },
  ],
};

/** Preguntas que valen para cualquier ciudad; {ciudad} y {sitio} se rellenan solos. */
const commonFaq: FaqItem[] = [
  {
    question: '¿Llevo paraguas hoy?',
    answer: 'Elige arriba el rato que vas a estar en la calle: si la probabilidad de lluvia pasa del 50 %, paraguas.',
  },
  {
    question: '¿Va a llover hoy en {ciudad}?',
    answer: 'Te enseñamos la probabilidad de lluvia de las próximas 4 horas, en tramos de media hora.',
  },
  {
    question: '¿Y mañana?',
    answer: 'Apúntate al aviso: cada día a las 7:30 te decimos si hace falta paraguas para salir de casa.',
  },
  {
    question: '¿Cuándo no merece la pena el paraguas?',
    answer: 'Con rachas de más de 60 km/h. Mejor capucha, o acabará del revés antes de llegar a {sitio}.',
  },
];

export function faqFor(city: City): FaqItem[] {
  const fill = (text: string) => text.replaceAll('{ciudad}', city.name).replaceAll('{sitio}', city.landmark);
  return [...commonFaq, ...city.localFaq].map((item) => ({
    question: fill(item.question),
    answer: fill(item.answer),
  }));
}
