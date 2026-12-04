import type { APIRoute } from 'astro';
import { buildEmailHtml } from '../../lib/daily-weather';

export const prerender = false;

// Vista previa del aviso diario: SOLO muestra el correo en el navegador. NO envía nada a nadie.
// Uso: https://www.sacoparaguas.es/api/vista-previa?fecha=2026-12-04 (añadir &lluvia=80 para un día de lluvia)
export const GET: APIRoute = async ({ url }) => {
  const fecha = url.searchParams.get('fecha') ?? '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return new Response('Indica una fecha, por ejemplo: /api/vista-previa?fecha=2026-12-04', {
      status: 400,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
    });
  }
  // ?lluvia=80 para ver el aviso de un día de lluvia (por defecto, 20 %: día sin lluvia).
  const lluvia = Math.min(100, Math.max(0, Number(url.searchParams.get('lluvia') ?? '20') || 0));
  const llueve = lluvia >= 50;
  const html = buildEmailHtml(
    llueve ? 'Llévate el paraguas al salir de casa' : 'Hoy puedes salir sin paraguas',
    llueve
      ? 'Es probable que te mojes de camino al trabajo.'
      : 'En principio llegas seco al trabajo. Aunque en Santander nunca se sabe…',
    lluvia,
    fecha,
  );
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
};
