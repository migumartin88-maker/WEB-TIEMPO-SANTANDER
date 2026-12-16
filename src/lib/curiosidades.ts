// "Los archivos secretos de la bahía": curiosidad que se añade al aviso de los viernes.
// Solo aparece la curiosidad cuya fecha (día de envío, hora de Santander) coincide con la de hoy.
// Si hoy no hay ninguna, el aviso sale exactamente igual que siempre.

const TITULO = 'Los archivos secretos de la bahía';

type Curiosidad = { emoji: string; texto: string };

const CURIOSIDADES: Record<string, Curiosidad> = {
  '2026-12-04': {
    emoji: '☔',
    texto: 'Si noviembre te ha parecido que no paraba de llover, no era impresión tuya: es, de media, el mes más lluvioso del año en Santander, con lluvia casi uno de cada dos días. Así que si has sacado el paraguas más que nunca, no estás solo. Ánimo, que lo peor del año ya casi ha pasado 😉',
  },
    '2026-12-11': {
    emoji: '☔',
    texto: '¿Llueve "todos los días" en Santander? No tanto como dice la fama: de media, llueve algo más de un día de cada tres. Los meses más pasados por agua van de octubre a enero, y el verano suele ser la época más seca. Eso sí, llueve lo bastante a menudo como para que el paraguas nunca se jubile del todo ☂️',
  },
    '2026-12-18': {
    emoji: '☁️',
    texto: 'Si has disfrutado del sol a principios de semana, guárdalo como un tesoro: diciembre es, de media, el mes con menos sol del año en Santander, con algo más de dos horas al día, frente a unas seis en julio. La buena noticia: el lunes llega el día más corto del año y, a partir de ahí, la luz empieza a volver poco a poco 🌅',
  },
};

function escapar(texto: string): string {
  return texto.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[c] ?? c);
}

// Devuelve el bloque HTML de la curiosidad de esa fecha, o '' si no hay ninguna.
export function curiosidadHtml(fecha: string): string {
  const curiosidad = CURIOSIDADES[fecha];
  if (!curiosidad) return '';
  return `
                        <div style="margin:28px 0 0;padding:16px 18px;background:#ffffff;border:1px solid #d6ddd6;border-left:4px solid #245649;border-radius:10px">
              <p style="margin:0 0 8px;font-weight:bold;font-size:16px">${escapar(curiosidad.emoji)} ${escapar(TITULO)}</p>
              <p style="margin:0">${escapar(curiosidad.texto)}</p>
            </div>`;
}
