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
        'Es un viento cálido y seco que llega del sur, bajando de las montañas. Puede subir mucho la temperatura: hay días de otoño e invierno en los que Santander pasa de 20 grados. Casi nunca trae lluvia, pero sí rachas muy fuertes que tiran ramas, macetas y paraguas. Cuando se marcha, muchas veces vuelve la lluvia.',
    },
    {
      question: '¿Qué es una galerna?',
      answer:
        'Es un cambio de tiempo muy rápido típico de la costa del Cantábrico, sobre todo en primavera y verano. Después de un día de calor, entra de repente un viento fuerte desde el mar, la temperatura baja muchos grados en pocos minutos y el mar se pone bravo. Si estás en la playa o en el agua y ves nubes oscuras acercándose por el oeste, sal con tiempo.',
    },
  ],
};

/** Preguntas que valen para cualquier ciudad; {ciudad} y {sitio} se rellenan solos. */
const commonFaq: FaqItem[] = [
  {
    question: '¿Llevo paraguas hoy?',
    answer:
      'Arriba eliges a qué hora sales y a qué hora vuelves, y te decimos si te vas a mojar. Si la probabilidad de lluvia pasa del 50 %, llévate el paraguas. Si además sopla fuerte, también te avisamos: aquí el viento cuenta tanto como la lluvia.',
  },
  {
    question: '¿Va a llover hoy en {ciudad}?',
    answer:
      'Te enseñamos lo que va a pasar en las próximas 4 horas, en tramos de media hora. Verás tres datos: la probabilidad de lluvia, el viento y las rachas, que son los golpes de viento más fuertes. El color te lo resume: verde, tranquilo; amarillo, atento; rojo, mejor ir preparado.',
  },
  {
    question: '¿Y mañana?',
    answer:
      'La web mira solo las próximas horas, que es cuando la previsión más acierta. Para mañana, apúntate al aviso gratuito: cada día a las 7:30 te llega un correo que te dice si necesitas paraguas para salir de casa. Puedes darte de baja cuando quieras.',
  },
  {
    question: '¿Cuándo no merece la pena el paraguas?',
    answer:
      'Cuando hay rachas de más de 60 km/h: con ese viento el paraguas se da la vuelta o se rompe, y acabará del revés antes de llegar a {sitio}. Mejor un chubasquero o una chaqueta con capucha. Entre 40 y 60 km/h aguanta, pero agárralo bien en las esquinas y cerca del mar.',
  },
];

export function faqFor(city: City): FaqItem[] {
  const fill = (text: string) => text.replaceAll('{ciudad}', city.name).replaceAll('{sitio}', city.landmark);
  return [...commonFaq, ...city.localFaq].map((item) => ({
    question: fill(item.question),
    answer: fill(item.answer),
  }));
}
