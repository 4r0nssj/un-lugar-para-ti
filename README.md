# Un pequeño lugar para ti ♡

Página romántica estática en HTML, CSS y JavaScript. Funciona en móvil y computador.

## 1. Personalizarla

Abre la carpeta del proyecto en Visual Studio Code.

### Contraseña
En `script.js`, cambia:
```js
const PASSWORD = "cambia-esta-clave";
```
por una contraseña que ella conozca.

**Importante sobre la privacidad:** esta es una contraseña visual, no una protección de seguridad real. Como la web es estática, el código y la contraseña se pueden inspeccionar desde el navegador. No uses una contraseña que proteja cuentas o información privada. Para contenido realmente privado hay que añadir autenticación del lado del servidor o protección de acceso del hosting.

### Cartas
En `script.js`, edita los títulos y textos dentro del arreglo `letters`.

### Nuestra historia
En `index.html`, busca la sección `NUESTRA HISTORIA` y reemplaza los textos de ejemplo.

### Apartado de disculpas
En `index.html`, busca la sección `04 — ALGO QUE QUIERO DECIRTE` y adapta el texto para que suene a ti. Mantén una disculpa honesta, sin justificar lo ocurrido ni hacer que ella se sienta presionada a perdonarte.

### Fotografías
Copia tres fotos a `assets/fotos/` y nómbralas exactamente:
- `recuerdo-1.jpg`
- `recuerdo-2.jpg`
- `recuerdo-3.jpg`

Puedes usar `.jpg` o convertir tus fotos a ese formato. Si cambias los nombres, actualiza también los `src` en `index.html`.

### Música
Pon un archivo MP3 en `assets/musica/` y nómbralo `nuestra-cancion.mp3`.
Por derechos de autor, usa un archivo que tengas derecho a compartir. La música comienza solo cuando ella pulsa el botón, porque los navegadores suelen bloquear la reproducción automática.

## 2. Probar en tu computador
Abre `index.html` en el navegador. Para una prueba local más cómoda, puedes usar la extensión **Live Server** de Visual Studio Code.

## 3. Publicar gratis con HTTPS en GitHub Pages
1. Crea una cuenta en https://github.com/.
2. Crea un repositorio nuevo, por ejemplo `un-lugar-para-ti`.
3. Sube todos los archivos y carpetas de este proyecto al repositorio. No subas el ZIP: sube el contenido descomprimido.
4. En el repositorio entra a **Settings → Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Elige la rama `main` y la carpeta `/ (root)`, luego pulsa **Save**.
7. Espera la publicación. GitHub mostrará una dirección similar a `https://tuusuario.github.io/un-lugar-para-ti/`.
8. Entra al enlace desde el celular para probarlo y compártelo con ella.

## 4. Antes de compartir
- Cambia la contraseña de ejemplo.
- Reemplaza las fotos y textos de ejemplo.
- Añade tu canción.
- Prueba todos los botones desde el celular.
- Recuerda que cualquier persona con el enlace puede abrir la página y que la contraseña visual no cifra ni protege los archivos.


## Cierre galáctico
Al final de la página, el botón **“Ver nuestro pequeño universo”** inicia una animación: las fotos de la galería orbitan hacia un agujero negro, se convierten en una explosión de partículas y forman un ramo floral de puntos luminosos con fuegos artificiales. Funciona en móvil y escritorio; no necesita librerías externas.

Para que aparezcan sus recuerdos, reemplaza las imágenes de `assets/fotos/` manteniendo los nombres `recuerdo-1.jpg`, `recuerdo-2.jpg` y `recuerdo-3.jpg` (o actualiza los `src` en `index.html`).
