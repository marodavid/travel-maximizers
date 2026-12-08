# SEO técnico y publicación

El proceso de compilación de Vite genera HTML completo para las portadas
`/`, `/en` y `/de` y sus tres páginas sobre Japón en familia. React
hidrata ese mismo HTML para mantener los formularios y los controles interactivos.
No hay una copia separada del contenido para buscadores.

**Rutas, etiquetas y datos estructurados:** `src/utils/routes.js` define las
rutas canónicas y sus traducciones, `src/utils/seo.js` los títulos y las
descripciones, y `src/utils/schema.js` el JSON-LD. El sitemap se genera a
partir de las mismas rutas. Al añadir una página, añádela a esas fuentes y a
las pruebas. Solo se listan URLs canónicas reales; no se generan fechas de
última modificación inventadas.

**Pruebas:**

```sh
npm run build
node --test tests/*.test.mjs
```

En Vercel, los despliegues con `VERCEL_ENV=preview` o `development`
añaden `noindex` en el HTML; producción permite indexación.
No usar la URL de preview para pedir indexación.

**Tras aprobar y desplegar en producción:**

1. Comprobar `https://www.travelmaximizers.com/`, `/en`, `/de` y la página
   de Japón en cada idioma. Cada URL canónica debe responder HTTP 200 y
   mostrar contenido en su HTML inicial. Confirmar que no haya `noindex`
   ni en HTML ni en la cabecera `X-Robots-Tag`.
2. Comprobar que `/es` redirija de forma permanente a `/`, y que una URL
   inexistente devuelva HTTP 404. Vercel sirve el archivo estático `404.html`
   al no encontrar una ruta. Confirmar que la raíz sin `www` siga
   redirigiendo al dominio canónico (configuración de dominios del proyecto).
3. En Google Search Console, verificar la propiedad del dominio, enviar
   `https://www.travelmaximizers.com/sitemap.xml` y usar Inspección de URL
   en la portada y en la página de Japón. En Bing Webmaster Tools, enviar
   el mismo sitemap. No seleccionar un dominio de preview.
4. Mirar el informe de indexación pasados unos días y comprobar qué
   versión canónica eligió el buscador. Detectar URLs duplicadas o errores
   antes de ampliar a más destinos. Un sitemap facilita el descubrimiento,
   no garantiza indexación ni posición.
