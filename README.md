# 💎 Joyería Reciclada - Sitio Web

Un sitio web estático moderno y elegante para una joyería especializada en piezas únicas hechas con materiales reciclados.

## ✨ Características

- 🎨 **Diseño espectacular y animado** con estilo femenino
- 🔍 **Buscador funcional** para encontrar joyas por tipo, material o estilo
- 📱 **Totalmente responsive** - se adapta a todos los dispositivos
- ⚡ **Rápido y ligero** - sitio estático sin dependencias externas
- 🌈 **Animaciones suaves** y efectos visuales modernos
- 🎯 **SEO friendly** y optimizado para GitHub Pages

## 🚀 Cómo subir a GitHub Pages

### Paso 1: Crear un repositorio en GitHub

1. Ve a [GitHub](https://github.com) y crea una cuenta si no tienes una
2. Haz clic en el botón "+" en la esquina superior derecha y selecciona "New repository"
3. Nombra tu repositorio (por ejemplo: `joyeria-reciclada`)
4. Elige si quieres que sea público o privado
5. **NO** marques "Initialize this repository with a README" (ya tenemos uno)
6. Haz clic en "Create repository"

### Paso 2: Subir los archivos

#### Opción A: Usando GitHub Desktop (Más fácil)

1. Descarga [GitHub Desktop](https://desktop.github.com/)
2. Instálalo y conéctalo con tu cuenta de GitHub
3. Abre GitHub Desktop y haz clic en "File" > "Add Local Repository"
4. Selecciona la carpeta donde están tus archivos (joya)
5. En la parte inferior, escribe un mensaje como "Primera versión del sitio web"
6. Haz clic en "Commit to main"
7. Haz clic en "Publish repository"

#### Opción B: Usando Git desde la terminal

Abre PowerShell o Terminal en la carpeta del proyecto y ejecuta:

```bash
git init
git add .
git commit -m "Primera versión del sitio web"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

(Reemplaza `TU-USUARIO` y `TU-REPOSITORIO` con tus datos)

### Paso 3: Activar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Haz clic en "Settings" (Configuración)
3. En el menú lateral, busca "Pages"
4. En "Source", selecciona "Deploy from a branch"
5. Elige la rama "main" y la carpeta "/ (root)"
6. Haz clic en "Save"
7. Espera unos minutos y tu sitio estará disponible en:
   `https://TU-USUARIO.github.io/TU-REPOSITORIO/`

## 📁 Estructura del Proyecto

```
joya/
│
├── index.html          # Página principal
├── styles.css          # Estilos y animaciones
├── script.js           # Funcionalidad del buscador
└── README.md          # Este archivo
```

## 🎨 Personalización

### Cambiar colores

Edita las variables CSS en `styles.css` (líneas 8-18):

```css
:root {
    --primary-pink: #ff6b9d;      /* Color principal */
    --secondary-pink: #ffb3d1;    /* Color secundario */
    --gold: #d4af37;              /* Color dorado */
    /* ... más colores ... */
}
```

### Agregar más productos

Abre `index.html` y busca la sección con clase `products-grid`. Agrega más tarjetas de producto siguiendo este formato:

```html
<div class="product-card" data-category="collares" data-material="vidrio" data-style="elegante">
    <div class="product-image">
        <div class="image-placeholder">📿</div>
    </div>
    <div class="product-info">
        <h3 class="product-title">Nombre del Producto</h3>
        <p class="product-description">Descripción del producto</p>
        <span class="product-tag">Estilo</span>
    </div>
</div>
```

### Cambiar información de contacto

Edita la sección de contacto en `index.html` (líneas con id="contacto") para actualizar:
- Email
- Teléfono
- Ubicación

## 🔍 Cómo funciona el buscador

El buscador busca en:
- Título del producto
- Descripción
- Categoría (collares, pulseras, anillos, etc.)
- Material (vidrio, metal, plástico, textil)
- Estilo (elegante, bohemio, moderno, casual, vintage)

## 📱 Compatibilidad

- ✅ Chrome/Edge (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (últimas versiones)
- ✅ Dispositivos móviles (iOS y Android)

## 🛠️ Tecnologías Utilizadas

- HTML5
- CSS3 (con animaciones y gradientes)
- JavaScript (Vanilla JS - sin frameworks)
- Google Fonts (Playfair Display y Poppins)

## 📝 Notas

- Este es un sitio web estático, perfecto para GitHub Pages
- No requiere servidor ni base de datos
- Todas las imágenes son placeholders (emojis) - puedes reemplazarlas con imágenes reales
- El formulario de contacto muestra una alerta, pero no envía emails realmente (necesitarías un backend para eso)

## 🎯 Próximos pasos sugeridos

1. Reemplazar los placeholders de imágenes con fotos reales de tus productos
2. Agregar más productos a la colección
3. Personalizar los colores según tu marca
4. Agregar un sistema de contacto real (puedes usar servicios como Formspree o EmailJS)

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y comercial.

---

**¡Disfruta de tu nuevo sitio web!** 💎✨

