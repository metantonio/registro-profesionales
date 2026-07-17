# Registro y Censo de Profesionales - La Gente del Petróleo

Este proyecto contiene una aplicación web estática, moderna y responsiva diseñada para recopilar información de profesionales venezolanos (dentro y fuera del país) para la organización **La Gente del Petróleo**.

La aplicación está diseñada para ser alojada de forma 100% gratuita en **GitHub Pages** y envía los datos registrados directamente al correo, mediante el servicio seguro y sin servidor de **Web3Forms**.

---

## 🛠️ Configuración Inicial (¡Paso Importante!)

Para que la aplicación envíe los datos de registro a su correo, debe configurar una clave de acceso única (**Access Key**). Siga estos sencillos pasos:

1. Ingrese a [web3forms.com](https://web3forms.com).
2. Introduzca el correo electrónico donde desea recibir los registros: [EMAIL_ADDRESS]
3. Haga clic en **"Create Access Key"**.
4. Revise su bandeja de entrada (y la carpeta de spam si es necesario). Recibirá un correo de Web3Forms con una clave como esta: `1234abcd-1234-abcd-1234-1234abcd1234`.
5. Abra el archivo [`app.js`](app.js) en un editor de texto.
6. En la línea 17, reemplace `"YOUR_ACCESS_KEY_HERE"` con la clave que recibió.
   ```javascript
   // Ejemplo:
   const WEB3FORMS_ACCESS_KEY = "tu-clave-aqui-recibida-por-correo";
   ```
7. Guarde el archivo. ¡Listo! El formulario ya está enlazado a su correo.

*Nota: Web3Forms permite recibir hasta 250 envíos de formulario mensuales en su plan gratuito sin costo alguno.*

---

## 🚀 Cómo Publicar en GitHub Pages

GitHub Pages permite alojar sitios web estáticos gratis directamente desde un repositorio. Siga estas instrucciones para publicar la app:

### Paso 1: Crear el repositorio en GitHub
1. Inicie sesión en su cuenta de [GitHub](https://github.com).
2. Cree un nuevo repositorio público haciendo clic en **"New"** (o visite [github.com/new](https://github.com/new)).
3. Nombre el repositorio como prefiera (ejemplo: `censo-profesionales` o `gente-petroleo`).
4. Deje las opciones de inicialización vacías (sin README, sin .gitignore) y haga clic en **"Create repository"**.

### Paso 2: Subir los archivos al repositorio
Si tiene Git instalado en su computadora:
1. Abra su consola o terminal en la carpeta del proyecto.
2. Ejecute los siguientes comandos:
   ```bash
   git init
   git add .
   git commit -m "Primer commit: Estructura del formulario y envío configurado"
   git branch -M main
   git remote add origin https://github.com/SU_USUARIO/NOMBRE_REPOSITORIO.git
   git push -u origin main
   ```
*(Reemplace `SU_USUARIO` y `NOMBRE_REPOSITORIO` con sus datos correspondientes).*

**Alternativa (Sin usar consola):**
1. En la página de su repositorio recién creado en GitHub, haga clic en el enlace **"uploading an existing file"**.
2. Arrastre y suelte los archivos `index.html`, `style.css`, `app.js` y `README.md`.
3. Haga clic en **"Commit changes"**.

### Paso 3: Activar GitHub Pages
1. Dentro de su repositorio en GitHub, vaya a la pestaña de **Settings** (Configuración) en la barra superior.
2. En el menú de la izquierda, busque la sección **Pages** (dentro del apartado "Code and automation").
3. En la sección **Build and deployment**:
   - En **Source**, asegúrese de que esté seleccionado **Deploy from a branch**.
   - En **Branch**, seleccione la rama **`main`** (o `master`) y la carpeta **`/ (root)`**.
4. Haga clic en **Save** (Guardar).
5. Espere 1 o 2 minutos. Recargue la página y verá un mensaje en la parte superior que dice:
   > **Your site is live at:** `https://SU_USUARIO.github.io/NOMBRE_REPOSITORIO/`

---

## 📋 Características de la Aplicación

- **Diseño Premium y Minimalista:** Utiliza una paleta inspirada en el petróleo (azul marino profundo y oro/ámbar) con tipografía limpia (*Inter*) y micro-interacciones (toggles de switch, loaders y checkmarks animados).
- **Campos Opcionales Identificados:** Los campos requeridos se marcan con un asterisco rojo (`*`), mientras que los opcionales se indican explícitamente para comodidad del usuario.
- **Campos Dinámicos Inteligentes:**
  - El selector de **Cédula de Identidad** cuenta con prefijo V/E para venezolanos y extranjeros.
  - El campo de **Estado** de residencia solo se muestra si el usuario selecciona **Venezuela** en la lista de países, manteniendo la interfaz despejada.
  - El campo de **Cédula** solo permite caracteres numéricos.
- **Validación Integrada:** Comprobaciones antes del envío para asegurar que la información obligatoria esté completa y las URLs tengan el formato correcto.
- **Adaptabilidad Móvil:** Diseño 100% responsivo para celulares, tabletas y computadoras.

---

## 🔒 Privacidad y Seguridad

- Los datos viajan cifrados mediante protocolo HTTPS (SSL) provisto de forma nativa por GitHub Pages y el servicio Web3Forms.
- No requiere bases de datos locales, eliminando riesgos de brechas de seguridad en servidores de almacenamiento.
