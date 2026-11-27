# Web Personal — Begoña García

Sitio web personal estático en **HTML, CSS y JavaScript puros**, con estética editorial cálida y listo para desplegar en **Cloudflare Pages** sin pasos de compilación.

## Estructura del proyecto

- `index.html`: Presentación, sección sobre mí, formación y certificados de Conquer Blocks, módulos técnicos con herramientas y sección de contacto.
- `style.css`: Sistema de diseño editorial (papel arena, marfil, tinta y acento terracota/rust), tipografías (`Playfair Display`, `Plus Jakarta Sans`, `JetBrains Mono`) y diseño responsive.
- `script.js`: Menú móvil, copia rápida de correo, validación del formulario y efectos de aparición suave al hacer scroll.
- `_headers`: Cabeceras de seguridad y caché para Cloudflare Pages.
- `wrangler.jsonc`: Configuración lista para desplegar con Wrangler.

## Cómo personalizar tu contenido

1. **Textos, certificados y enlaces**: Edita `index.html` para actualizar tu biografía, enlaces de certificados, correo (`bego.navarrete@gmail.com`) o perfil de LinkedIn.
2. **Formulario de contacto**: Actualmente valida y confirma en cliente. Para recibir mensajes reales puedes conectarlo a un endpoint en `functions/api/contact.js` (Cloudflare Pages Functions) o a Formspree.

## Despliegue en Cloudflare Pages

### Opción 1: Conexión directa con GitHub (recomendada)

1. Entra en el panel de [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Selecciona el repositorio `begogarcianavarrete/web-personal-cloudflare`.
3. En **Build settings**:
   - **Framework preset**: `None`
   - **Build command**: *(dejar vacío)*
   - **Build output directory**: `.` (o `/` según muestre la interfaz)
4. Haz clic en **Save and Deploy**. Cada `git push` a `main` actualizará la web automáticamente.

### Opción 2: Despliegue desde terminal con Wrangler

```bash
npx wrangler pages deploy .
```

## Vista previa en local

```bash
python3 -m http.server 8080
```

Después abre `http://localhost:8080` en tu navegador.