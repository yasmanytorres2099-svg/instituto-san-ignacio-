# Instituto San Ignacio — Sitio Web Institucional

Proyecto final: sitio estático institucional de 5 páginas (index + 4 secundarias), maquetado en HTML5 semántico y estilado con SASS + Bootstrap personalizado.

## 📁 Estructura del proyecto

```
proyecto-final/
├── index.html                  ← única página en la raíz
├── paginas/
│   ├── nosotros.html
│   ├── oferta-educativa.html
│   ├── novedades.html
│   └── contacto.html
├── assets/
│   └── img/                    ← imágenes y favicon
├── scss/                       ← código fuente SASS (editar acá)
│   ├── main.scss               ← punto de entrada
│   ├── base/                   ← variables, mixins, reset, tipografía, placeholders
│   ├── components/             ← navbar, botones, tarjetas, sello, footer
│   ├── layout/                 ← hero, grillas y secciones
│   └── pages/                  ← estilos específicos por página
├── css/
│   └── main.css                ← CSS compilado (el que se linkea en el HTML)
└── js/
    └── main.js                 ← nav activo, filtro de novedades, validación de form, init AOS
```

## 🎨 Identidad visual

- **Colores:** azul tinta `#16233F`, dorado `#B8933D`, papel `#F6F3EC`, verde bosque `#2F5C46`
- **Tipografías:** Fraunces (títulos) + Source Sans 3 (texto), vía Google Fonts
- **Elemento distintivo:** el "sello" hexagonal (inspirado en un sello de diploma), presente en el logo, tarjetas y divisores de sección

## 🛠️ Cómo compilar el SASS

El repositorio ya incluye `css/main.css` compilado, así que el sitio funciona tal cual. Si modificás algo en `/scss`, necesitás recompilar:

```bash
npm install -g sass
sass scss/main.scss css/main.css --style=compressed --watch
```

## 🧩 Tecnologías utilizadas

- HTML5 semántico
- SASS (nesting, partials, mixins, `@extend`/placeholders, variables)
- Bootstrap 5 (grid, navbar, accordion, formularios) — personalizado, sin estilos genéricos
- AOS (Animate On Scroll) para animaciones al hacer scroll
- JavaScript vanilla (nav activo, filtro de novedades, validación de formulario)

## 🚀 Deploy

### GitHub
```bash
git init
git add .
git commit -m "feat: estructura inicial del proyecto"
git branch -M main
git remote add origin <URL_DE_TU_REPOSITORIO>
git push -u origin main
```

### Vercel / Netlify
1. Conectá tu cuenta de GitHub en [vercel.com](https://vercel.com) o [netlify.com](https://netlify.com)
2. Importá este repositorio
3. Build command: (ninguno, es un sitio estático)
4. Output/publish directory: `/` (raíz del proyecto)
5. Deploy 🎉

## ✅ Checklist de la consigna

- [x] 5 archivos HTML (index + 4 secundarios) con contenido distintivo
- [x] Etiquetas semánticas (`header`, `nav`, `main`, `section`, `article`, `footer`)
- [x] SEO: `title`, `meta description`, `canonical`, `alt` en imágenes, un solo `h1` por página
- [x] SASS con nesting, partials, mixins, `@extend`, variables
- [x] Responsive (mobile-first, breakpoints sm/md/lg/xl)
- [x] Animaciones y transiciones (AOS + `@keyframes` + hovers)
- [x] Bootstrap personalizado (sin estilos genéricos)
- [x] Nav con acceso a las 5 páginas desde cualquier lugar
- [x] Solo `index.html` en la raíz, resto en `/paginas`
