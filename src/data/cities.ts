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
        'Es un viento cálido y seco que llega del sur, bajando de las montañas. Puede subir mucho la temperatura: hay días de otoño e invierno en los que Santander pasa de 20 grados. Casi nunca trae lluvia, pero sí rachas muy fuertes que tiran ramas, macetas y paraguas. Cuando se marcha, muchas veces vuelve la lluvia, y a veces de golpe.',
    },
    {
      question: '¿Qué es una galerna?',
      answer:
        'Es un cambio de tiempo muy rápido típico de la costa del Cantábrico, sobre todo en primavera y verano. Después de un día de calor, entra de repente un viento fuerte desde el mar, la temperatura puede bajar 10 grados o más en poco tiempo y el mar se pone bravo. Si estás en la playa o en el agua y ves nubes oscuras acercándose por el oeste, sal con tiempo. Esta web no avisa de galernas: si hay aviso de AEMET o del 112 Cantabria, hazles caso.',
    },
  ],
};

/** Preguntas que valen para cualquier ciudad; {ciudad} y {sitio} se rellenan solos. */
const commonFaq: FaqItem[] = [
  {
    question: '¿Llevo paraguas hoy?',
    answer:
      'Arriba eliges el rato que vas a estar en la calle, de media hora a 4 horas, y te decimos qué posibilidades hay de que llueva. Si sale un 50 % o más, es decir, la mitad de posibilidades o más, llévate el paraguas. Y si sopla fuerte, también te avisamos: aquí el viento cuenta tanto como la lluvia.',
  },
  {
    question: '¿Va a llover hoy en {ciudad}?',
    answer:
      'Puedes mirar cualquier rato de las próximas 4 horas. Te enseñamos lo peor que se espera en ese rato: la probabilidad de lluvia, el viento y las rachas, que son los golpes de viento más fuertes. El color te lo resume: verde, tranquilo; amarillo, atento; rojo, mejor ir preparado.',
  },
  {
    question: '¿A qué hora va a llover hoy?',
    answer:
      'Cambia arriba la hora de inicio y de fin y mira cómo cambia el porcentaje: así ves en qué momento hay más riesgo, dentro de las próximas 4 horas.',
  },
  {
    question: '¿Y mañana?',
    answer:
      'La web mira solo las próximas horas, que es cuando la previsión más acierta. Si quieres saberlo cada mañana sin entrar, apúntate al aviso gratuito: a las 7:30 te llega un correo que te dice si va a llover entre las 7:30 y las 9:30, justo cuando sales de casa. Puedes darte de baja cuando quieras.',
  },
  {
    question: '¿Cuándo no merece la pena el paraguas?',
    answer:
      'Cuando las rachas llegan a 60 km/h o el viento sale en rojo: el paraguas acabará del revés antes de llegar a {sitio}. Mejor un chubasquero o una chaqueta con capucha. Entre 40 y 60 km/h aguanta, pero agárralo fuerte en las esquinas y cerca del mar.',
  },
];

export function faqFor(city: City): FaqItem[] {
  const fill = (text: string) => text.replaceAll('{ciudad}', city.name).replaceAll('{sitio}', city.landmark);
  return [...commonFaq, ...city.localFaq].map((item) => ({
    question: fill(item.question),
    answer: fill(item.answer),
  }));
}
