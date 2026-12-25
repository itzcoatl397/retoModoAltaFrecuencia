# Embudo Modo Alta Frecuencia

Sitio del Reto Modo Alta Frecuencia: https://reto.modoaltafrecuencia.com

Todo lo que se publica está en la carpeta `sitio/`. Las rutas de esta guía parten de ahí. Para ver el embudo en tu computadora, abre `sitio/index.html` con doble clic.

## Cómo se actualiza

Con Netlify conectado a este repositorio, cada cambio guardado en la rama `main` se publica solo. Mientras no esté conectado, abre el proyecto del embudo en Netlify, entra a **Deploys** y arrastra la carpeta `sitio`.

- **Cambiar un dato** (precio, fechas, enlaces): abre `sitio/js/config.js` en GitHub, presiona el lápiz, edita y guarda con **Commit changes**.
- **Subir un video, audio o imagen:** entra a su carpeta en GitHub y usa **Add file > Upload files**. Desde el navegador, GitHub acepta archivos de hasta 25 MB.
- **Junta los cambios antes de guardarlos en `main`:** en el plan gratis de Netlify, cada publicación cuesta 15 de los 300 créditos del mes, y las visitas también consumen créditos. Al agotarse, Netlify deja de publicar hasta el siguiente periodo.
- **Deshacer un cambio publicado:** en Netlify, entra a **Deploys**, abre la versión anterior y presiona **Publish deploy**. Corrige después el archivo en GitHub.

## Páginas, en orden

| Paso | Archivo | Qué es |
|---|---|---|
| 1 | `index.html` | Visualización gratis (aquí llegan los anuncios) |
| 2 | `gracias.html` | Gracias y audio |
| 3 | `reto.html` | Venta del Reto 7 días |
| 4 | `pago.html` | Datos y pago |
| 5 | `bienvenida.html` | Primeros pasos después de pagar |
| 6 | `sala.html` | Sala diaria del Reto |
| 7 | `siguiente-paso.html` | Los 21 días de integración. Mentoría y seminario están ocultos |
| | `privacidad.html` | Aviso de privacidad, enlazado en todas las páginas |

## Archivos por colocar

Usa exactamente estos nombres. El logo, las fotos de Kisco y las portadas ya están puestos; para cambiar alguno, reemplaza el archivo.

| Carpeta | Archivo | Medida sugerida |
|---|---|---|
| `imagenes/logo/` | `logo-maf.jpg` | fondo negro, 560 x 640 |
| `imagenes/logo/` | `icono.png` | cuadrado, 192 x 192 (pestaña del navegador) |
| `imagenes/coach/` | `coach-1.jpg`, `coach-2.jpg` | 800 x 1000, vertical |
| `imagenes/portadas/` | `vsl-visualizacion.jpg`, `vsl-reto.jpg`, `grabacion.jpg` | 1280 x 720 |
| `imagenes/testimonios/` | capturas, con permiso de la persona | libre |
| `videos/` | `vsl-visualizacion.mp4` (ya puesto), `vsl-reto.mp4` (2 min) | 1280 x 720, MP4 H.264 |
| `videos/grabaciones/` | `dia-1.mp4` a `dia-7.mp4` | 1280 x 720 |
| `videos/testimonios/` | videos de alumnos, con permiso | libre |
| `audios/` | `visualizacion-limon.mp3` | MP3 |
| `documentos/` | `cuaderno-del-reto.pdf` | carta |

Mientras falte un video o audio, la página muestra "disponible muy pronto".

## Datos por cambiar

Todo está en `js/config.js`: precio, fechas, WhatsApp, enlace de pago, Zoom, grupo, testimonios y a dónde llegan los formularios.

- **Sin `webhookContactos`**, el registro de la visualización gratis no se guarda en ningún lado; solo te llega si la persona te escribe por WhatsApp. Conéctalo antes de pagar anuncios.
- **Sin `linkPago`**, el botón de pagar abre WhatsApp con los datos de la persona.
- El pago es con Hotmart (`linkPago`). En la configuración del producto en Hotmart, pon la dirección publicada de `bienvenida.html` como página de agradecimiento.
- `precio` y `precioUsd` solo cambian el texto del sitio. El cobro lo define Hotmart: revisa que coincidan.
- `nombreReto` cambia el nombre en todos los textos visibles. El título de la pestaña está en la línea `<title>` de `reto.html`, y el del calendario en el archivo `.ics`.
- `mostrarProductos: true` vuelve a mostrar la mentoría, el seminario y la sesión de claridad en `siguiente-paso.html`.
- `linkIntegracion` es el acceso a los 21 días. Mientras esté vacío, el botón abre WhatsApp.
- `instagram` es la dirección completa del perfil.
- Las tareas de cada día se escriben en `js/sala.js`.
- La preventa se oculta sola al pasar `preventaHasta`.
- Si cambias la fecha u hora del Reto, cambia también `documentos/reto-7-dias.ics`. Ahí cada sesión aparta 60 minutos.

## Guardar los registros en GoHighLevel

1. Crea un workflow con el disparador **Inbound Webhook** y copia su URL.
2. Pégala en `webhookContactos`, dentro de `js/config.js`.
3. Publica el sitio y envía un registro de prueba en cada formulario.
4. En el disparador, elige ese registro como referencia. Llegan estos campos: `formulario` (visualizacion, pago o sesion), `nombre`, `whatsapp` (con código de país, por ejemplo +525512345678), `correo` (opcional en la visualización), `sentir`, `codigo`, `seguimiento`, `meta`, `interes`, `dia`, `hora`.
5. Agrega una acción que cree o actualice el contacto con esos campos y usa `formulario` para separar cada caso.

Si el registro de prueba no aparece en GoHighLevel, no lances anuncios todavía. Inbound Webhook es un disparador premium: revisa su costo en tu cuenta.

## Antes de publicar

- `privacidad.html` es un borrador: escribe el `domicilio` en `js/config.js` y pide a un abogado que lo revise. Mientras falte, la página lo marca como pendiente.
- `bienvenida.html` y `sala.html` no aparecen en buscadores, pero cualquiera con el enlace puede abrirlas. No tienen contraseña.
