# Hospedaje Doña Pimpa — primera versión
Astro, TypeScript y Tailwind CSS. Sitio estático, sin servidor ni base de datos.

## Ver en local
1. Instalar Node.js (versión 24).
2. `npm ci`
3. `npm run dev`

## Publicar con Cloudflare Pages y GitHub
Crear ambas cuentas gratuitas con un correo del negocio. Crear un repositorio, subir estos archivos (sin node_modules/ ni dist/), conectar sólo ese repositorio desde Cloudflare Pages usando la integración Git y seleccionar main. Configurar comando de compilación `npm run build`, directorio de salida `dist`, Node.js 24. Crear el proyecto con el nombre deseado. Una vez que Cloudflare confirme su dirección exacta, configurar variable de entorno SITE_URL con esa URL HTTPS (sin dominio comprado) y recompilar. Esto activa sitemap, canonical y datos estructurados. Mientras no se configure SITE_URL, el archivo robots.txt bloquea indexación para permitir revisión previa.

## Pendientes antes de indexar
Confirmar dirección exacta, correo, enlace de Google Maps, servicios, capacidad, tarifas y autorización de las fotos provenientes de la página actual. No se copiaron fotografías ni testimonios generados por Durable. El enlace de WhatsApp sólo prepara una solicitud; no registra reservas ni pagos automáticamente.
Confirmar la ficha Google Business Profile, añadir el sitio definitivo y verificarlo en Search Console. Mantener activo el sitio Durable hasta verificar la transición.
