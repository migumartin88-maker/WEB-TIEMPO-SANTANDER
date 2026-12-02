import type { APIRoute } from 'astro';
import { buildEmailHtml } from '../../lib/daily-weather';

export const prerender = false;

// Vista previa del aviso diario: SOLO muestra el correo en el navegador. NO envía nada a nadie.
// Uso: https://www.sacoparaguas.es/api/vista-previa?fecha=2026-12-04
export const GET: APIRoute = async ({ url }) => {
  const fecha = url.searchParams.get('fecha') ?? '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return new Response('Indica una fecha, por ejemplo: /api/vista-previa?fecha=2026-12-04', {
      status: 400,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
    });
  }
  const html = buildEmailHtml(
    'Hoy puedes salir sin paraguas',
    'En principio llegas seco al trabajo. Aunque en Santander nunca se sabe…',
    20,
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
