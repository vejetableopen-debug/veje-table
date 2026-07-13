# 🌱 Veje Tablet Open - Guía Rápida de Inicio

## ¡Bienvenido! Tu sitio web está listo para usar

Tu proyecto **Veje Tablet Open** es un sitio web completo, moderno y totalmente personalizable. Esta guía te ayudará a comenzar en 5 minutos.

---

## 📦 Lo Que Obtuviste

Un proyecto profesional con:
- ✅ **Página HTML5 moderna** (`index.html`)
- ✅ **Estilos CSS3 completos** (`css/style.css`)
- ✅ **JavaScript interactivo** (`js/script.js`)
- ✅ **Contenido centralizado** (`data/contenido.json`)
- ✅ **7 imágenes generadas** para todos los productos
- ✅ **100% Responsive** - Se adapta a celulares, tablets y computadoras
- ✅ **Documentación completa** - Código comentado en español

---

## 🚀 Cómo Usar el Sitio

### Opción 1: Servidor Local Simple (Recomendado)

**Con Python 3:**
```bash
python3 -m http.server 8000
# Luego abre: http://localhost:8000
```

**Con Python 2:**
```bash
python -m SimpleHTTPServer 8000
# Luego abre: http://localhost:8000
```

**Con Node.js (http-server):**
```bash
npx http-server
```

### Opción 2: En VS Code
1. Instala la extensión "Live Server"
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server"

### Opción 3: Servidor Web Real
Sube los archivos a cualquier hosting web (Vercel, Netlify, etc.)

---

## ✏️ Cómo Personalizar

### 1. 🖼️ Cambiar Imágenes

Reemplaza los archivos PNG en la carpeta `/images/`:

| Archivo | Qué Es |
|---------|--------|
| `logo.png` | Logo del proyecto (80x80px) |
| `bioprotect.png` | Imagen del abono BioProtect |
| `bioterra.png` | Imagen del abono BioTerra |
| `medicinales.png` | Plantas medicinales |
| `ornamentales.png` | Plantas ornamentales |
| `florales.png` | Plantas florales |
| `hortalizas.png` | Hortalizas/Verduras |

**Consejo**: Mantén los mismos nombres de archivo.

### 2. 📝 Cambiar Textos y Contenido

Abre `/data/contenido.json` y edita:

```json
{
  "bioprotect": {
    "title": "Nuevo título aquí",
    "description": "Nueva descripción...",
    "materiales": [
      "Material 1",
      "Material 2"
    ]
  }
}
```

**Ventaja**: No necesitas editar HTML, todos los cambios se reflejan automáticamente.

### 3. 🎨 Cambiar Colores

En `/css/style.css`, busca la sección `:root` y cambia:

```css
:root {
    --color-primary: #2E8B57;           /* Verde principal */
    --color-primary-light: #4CAF50;     /* Verde claro */
    --color-secondary: #8B7355;         /* Marrón tierra */
    --color-accent: #1a3a52;            /* Azul oscuro */
    --color-warning: #FFC107;           /* Amarillo */
}
```

### 4. 📞 Cambiar Datos de Contacto

En `/data/contenido.json`:

```json
"contacto": {
  "email": "tu-email@example.com",
  "telefono": "+34 123 456 789",
  "redes": {
    "facebook": "https://facebook.com/tu-usuario",
    "instagram": "https://instagram.com/tu-usuario",
    "twitter": "https://twitter.com/tu-usuario"
  }
}
```

---

## 🎯 Checklist de Personalización

Completa estos pasos para un sitio 100% personalizado:

- [ ] **Imágenes**: Reemplaza las 7 imágenes PNG en `/images/`
- [ ] **Contenido**: Edita `/data/contenido.json` con tu información
- [ ] **Contacto**: Actualiza email, teléfono y redes sociales
- [ ] **Colores**: (Opcional) Ajusta los colores en `/css/style.css`
- [ ] **Prueba**: Abre el sitio en tu navegador y verifica todo
- [ ] **Móvil**: Prueba en tu celular (debe verse perfecto)

---

## 📁 Estructura de Carpetas

```
tu-proyecto/
├── index.html                 ← Página principal
├── css/
│   └── style.css             ← Estilos (776 líneas)
├── js/
│   └── script.js             ← Interactividad (341 líneas)
├── data/
│   └── contenido.json        ← TODOS tus textos
├── images/
│   ├── logo.png              ← Tu logo
│   ├── bioprotect.png
│   ├── bioterra.png
│   ├── medicinales.png
│   ├── ornamentales.png
│   ├── florales.png
│   └── hortalizas.png
├── README.md                 ← Documentación completa
└── GUIA_RAPIDA.md           ← Esta guía
```

---

## 🌐 Características del Sitio

### Secciones Principales

1. **Encabezado**: Logo + Menú navegable
2. **Inicio**: Bienvenida con descripción
3. **BioProtect**: 
   - Materiales
   - 9 Instrucciones paso a paso
   - 7 Beneficios
   - Nota importante
4. **BioTerra**: 
   - Materiales
   - 9 Instrucciones
   - 7 Beneficios
5. **BioHuerto**: 4 categorías de plantas
6. **Contacto**: Email, teléfono, redes sociales
7. **Pie de página**: Información y créditos

### Funcionalidades

✨ **Diseño Responsivo**
- Se ve perfecto en celulares, tablets y computadoras
- Menú adaptativo
- Imágenes que se ajustan automáticamente

✨ **Interactividad**
- Botones "Ver información" que abren secciones
- Desplazamiento suave (smooth scroll)
- Efectos hover en botones
- Animaciones al cargar

✨ **Accesibilidad**
- Código HTML5 semántico
- Navegación clara
- Contraste de colores adecuado

---

## 🔍 Problemas Comunes y Soluciones

### ❌ Las imágenes no se ven

**Solución:**
1. Verifica que el archivo esté en `/images/`
2. Revisa que el nombre sea exacto (incluyendo mayúsculas)
3. Limpia la caché del navegador (Ctrl+Shift+Supr)

### ❌ El contenido JSON no carga

**Solución:**
1. Asegúrate de usar un servidor HTTP (no `file://`)
2. Revisa la consola (F12) por errores
3. Verifica que `/data/contenido.json` exista

### ❌ Los estilos no se aplican

**Solución:**
1. Limpia la caché (Ctrl+Shift+Supr)
2. Verifica que `css/style.css` exista
3. Recarga la página (F5)

### ❌ El menú no funciona

**Solución:**
- Los enlaces deben comenzar con `#`
- Verifica que los IDs coincidan exactamente

---

## 📱 Responsive Design

El sitio se adapta automáticamente:

- **Computadora** (> 1024px): 2 columnas
- **Tablet** (768px - 1024px): 2 columnas adaptadas
- **Celular pequeño** (< 480px): 1 columna vertical

**Prueba en tu celular**: Abre el sitio y redimensiona la ventana. Debe verse bien en todos los tamaños.

---

## 🚀 Próximos Pasos

### Para Mejorar Más (Opcional)

1. **Optimizar Imágenes**: 
   - Comprime PNG en [TinyPNG](https://tinypng.com/)
   - Reduce el tamaño de archivo

2. **Agregar Más Secciones**:
   - Copia y pega tarjetas en HTML
   - Añade datos al JSON

3. **Cambiar Tipografía**:
   - Importa Google Fonts
   - Actualiza la variable `--font-primary`

4. **Mejorar SEO**:
   - Actualiza metadatos en `<head>`
   - Añade descripciones más específicas

### Desplegar a Internet

**Opción 1: Vercel (Recomendado)**
1. Sube a GitHub
2. Importa en Vercel
3. ¡Listo! Tu sitio está online

**Opción 2: Netlify**
1. Sube a GitHub
2. Conecta Netlify
3. Se despliega automáticamente

**Opción 3: Hosting Tradicional**
- Comprime los archivos en ZIP
- Sube a tu hosting via FTP/SFTP

---

## 💡 Tips Importantes

✅ **Haz backups**: Guarda una copia de tus cambios
✅ **Prueba en móvil**: El responsive es importante
✅ **Valida el HTML**: Usa [W3C Validator](https://validator.w3.org/)
✅ **Optimiza imágenes**: Usa PNG/WebP con buen tamaño
✅ **Usa un editor**: VS Code, Sublime Text, etc.

---

## 📚 Archivos Incluidos

| Archivo | Descripción |
|---------|------------|
| `index.html` | 203 líneas HTML comentado |
| `css/style.css` | 776 líneas CSS comentado |
| `js/script.js` | 341 líneas JavaScript comentado |
| `data/contenido.json` | 162 líneas JSON estructurado |
| `README.md` | Documentación técnica completa |
| `GUIA_RAPIDA.md` | Esta guía (para comenzar) |

---

## 📞 Necesitas Ayuda?

### 1. Lee los comentarios en el código
Todo está comentado en español explicando qué hace cada sección.

### 2. Revisa README.md
Tiene información técnica más detallada.

### 3. Consulta los archivos
Los nombres de archivos y carpetas son descriptivos y están en español.

---

## ✨ Características Técnicas Avanzadas

El código incluye:

- ✅ CSS Grid y Flexbox
- ✅ Variables CSS para fácil personalización
- ✅ Media Queries para responsive
- ✅ Intersection Observer para animaciones
- ✅ Carga dinámica de JSON
- ✅ Event listeners para interactividad
- ✅ Smooth scroll behavior
- ✅ Efectos hover y transiciones

**Todo sin frameworks externos** - Solo HTML5, CSS3 y JavaScript puro.

---

## 🎓 Aprendizaje

Si quieres entender mejor el código:

1. **HTML**: Busca los comentarios `<!-- SECCIÓN -->` 
2. **CSS**: Revisa la sección `:root` con variables
3. **JavaScript**: Lee las funciones comentadas

El código está escrito para ser entendido fácilmente.

---

## ¡Éxito! 🎉

Tu sitio web profesional está listo. Ahora:

1. Personaliza el contenido
2. Prueba en diferentes dispositivos
3. Despliega a internet
4. ¡Comparte con tu profesor!

**Recuerda**: La estructura modular permite cambiar y actualizar fácilmente en el futuro.

---

**Versión**: 1.0  
**Última actualización**: 2024  
**Estado**: Listo para usar
