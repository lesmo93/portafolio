# Portafolio · Christian Lesmo

Sitio web personal de **Christian Lesmo**, Software Engineer Senior con más de 12 años de experiencia en el sector financiero.

Es un sitio estático, responsive y dinámico, hecho con **HTML, CSS y JavaScript puro**, sin frameworks ni paso de build.

## Qué incluye

- **Hero** con texto animado, red de partículas, contadores y botón de descarga del CV.
- **Proyectos destacados** con filtros por categoría y un detalle con el flujo de cada solución:
  API Activities, integración con billetera Tigo, pago de haberes jubilatorios IPS, integración con SPI del BCP,
  aplicación móvil de Visión Banco, extractos bancarios MT940, modernización y migración a cloud AWS, y seguridad con OWASP.
- **Experiencia laboral** en formato de línea de tiempo.
- **Stack y habilidades**: muestra las tecnologías de uso más frecuente y un botón "Ver más".
- **Formación** y **certificaciones** con filtros por tema.
- **Contacto** con formulario (Netlify Forms), WhatsApp, correo y LinkedIn.
- **Tema claro y oscuro**, con la paleta de colores del CV.
- Accesible (navegación por teclado, `prefers-reduced-motion`) y adaptado a móvil, tablet y escritorio.

## Estructura

```
.
├── index.html            # Contenido y estructura de la página
├── css/style.css         # Estilos, temas y diseño responsive
├── js/main.js            # Datos (proyectos, stack, certificaciones) e interactividad
├── assets/
│   ├── avatar.jpg        # Foto de perfil
│   ├── favicon.svg
│   └── Christian_Lesmo_CV.pdf
└── netlify.toml          # Configuración de despliegue y cabeceras de seguridad
```

## Paleta

| Color | Hex |
| --- | --- |
| Gris pizarra | `#2d343c` |
| Cian | `#14c2ff` |
| Azul | `#009ee1` |
| Azul profundo | `#0091c4` |
| Gris claro | `#edf1f3` |

## Ejecutar en local

No requiere instalar dependencias. Desde la carpeta del proyecto:

```bash
python -m http.server 8000
```

Luego abre <http://localhost:8000>. También puedes abrir `index.html` directamente, aunque el formulario de contacto solo funciona una vez desplegado en Netlify.

## Cómo editar el contenido

- **Proyectos, stack y certificaciones:** arreglos `PROJECTS`, `STACK` y `CERTS` al inicio de `js/main.js`.
  En `STACK`, el tercer valor `1` marca las tecnologías que se muestran sin pulsar "Ver más".
- **Experiencia, formación y textos:** directamente en `index.html`.
- **Colores:** variables CSS al inicio de `css/style.css`.
- **CV:** reemplaza `assets/Christian_Lesmo_CV.pdf` conservando el nombre del archivo.

## Despliegue en Netlify

1. En [Netlify](https://app.netlify.com) elige **Add new site → Import an existing project** y conecta este repositorio de GitHub.
2. Configura:
   - **Build command:** vacío
   - **Publish directory:** `.`
3. Pulsa **Deploy**. Cada `git push` a `main` publicará la nueva versión automáticamente.

Para recibir los mensajes del formulario por correo: **Forms → Settings & usage → Form notifications → Add notification → Email**.

## Contacto

- Correo: christian.lesmo93@gmail.com
- LinkedIn: <https://www.linkedin.com/in/christian-lesmo>
