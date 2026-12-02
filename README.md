# Agrosolar — Propuesta de rediseño web (prototipo)

Prototipo de rediseño para **Agrosolar Energías Renovables** (Tandil).
**No es el sitio oficial** ni está autorizado por la empresa: es una propuesta para presentar en reunión.
Por eso la página lleva `noindex` y el aviso "prototipo no oficial" en el pie.

## Cómo verlo

Opción simple: doble clic en `index.html`.

Opción recomendada (igual a como funcionará publicado), desde esta carpeta:

```bash
python3 -m http.server 8000
```

y abrir <http://localhost:8000>. Funciona sin internet, porque las fuentes están incluidas en el proyecto.

## Estructura

```
index.html            Portada (una sola página por ahora)
data/empresa.js       ⭐ Datos de contacto, mensajes, valores de presupuesto.
css/tokens.css        Colores, tipografías, espaciados. Cambiar acá = cambia toda la web.
css/base.css          Reseteo, tipografía base, foco accesible, movimiento reducido.
css/components.css    Botones, header, menú móvil, marcos de foto, etiquetas.
css/sections.css      Composición de cada sección.
css/intro.css, formulario.css   Estilos de cada módulo.
js/main.js            Datos, WhatsApp por sección, menú, header, animaciones, diagrama.
js/intro.js           Intro "Un día de sol" (avanza con el scroll).
js/formulario.js      "Armá tu proyecto" y solicitud de presupuesto.

EN PAUSA (no cargado por index.html): chat
  data/conocimiento.js, js/chat.js, css/chat.css, servidor/apps-script/
assets/fonts/         Archivo + IBM Plex Mono (licencia OFL, libres).
assets/img/logo/      Logo original + versión negativa (texto claro) para fondos oscuros.
assets/img/proyectos/ Acá van las fotos reales cuando estén autorizadas.
docs/                 Auditoría, decisiones y pendientes con el cliente.
```

## Tareas frecuentes

**Cambiar un teléfono o un mensaje de WhatsApp:** editar `data/empresa.js`.
Cada botón de WhatsApp tiene `data-wa="clave"` y toma el mensaje de esa clave.

**Agregar una foto real a un marco vacío:** dentro del `<figure class="marco">` correspondiente,
agregar como primer hijo:

```html
<img src="assets/img/proyectos/obra-01.webp" alt="Descripción real de lo que se ve" width="1600" height="1200" loading="lazy">
```

El estado "Foto pendiente" se oculta solo (CSS `:has(> img)`). La foto del hero **no** lleva `loading="lazy"`.
Exportar fotos en `.webp`, ~1600 px de lado mayor, calidad 80.

**Cambiar un color de marca:** `css/tokens.css`. No escribir colores sueltos en otros archivos.

## Principios del proyecto

- No se inventan datos: todo lo que se muestra viene de agrosol.ar o @agrosolartandil (ver `docs/auditoria.md`).
- Ningún botón decorativo: todo enlace funciona o está marcado visiblemente como pendiente.
- Sin JS, el contenido y los contactos funcionan; la intro y el formulario requieren JS.
- Respeta "reducir movimiento" del sistema operativo.

## Por qué HTML/CSS/JS puro (y no Astro, todavía)

En la auditoría recomendé Astro. Esta Mac no tiene Node.js instalado y para el prototipo
de la reunión (una sola página) no hace falta: agregaría instalación y build sin beneficio visible.
Los datos ya están separados del diseño, así que migrar a Astro cuando sumemos páginas por
servicio (para SEO) será mecánico. Ver `docs/decisiones.md`.

## Git

Las operaciones de Git (commit, push, ramas, publicación) las hace el responsable del proyecto manualmente.
