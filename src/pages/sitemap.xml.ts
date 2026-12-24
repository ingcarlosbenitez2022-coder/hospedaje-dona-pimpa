import type { APIRoute } from 'astro';
const routes=['/','/habitaciones/','/servicios/','/galeria/','/turismo/','/turismo/bahia-de-las-aguilas/','/turismo/cabo-rojo/','/reservaciones/','/contacto/','/blog/','/en/'];
export const GET: APIRoute = ({site})=> new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+(site?routes.map(r=>'<url><loc>'+new URL(r,site).href+'</loc></url>').join(''):'')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
