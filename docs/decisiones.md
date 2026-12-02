# Decisiones de diseño y técnicas

Registro breve de qué decidimos y por qué. Agregar una entrada cada vez que cambie algo importante.

## 2026-12-01 — Base del prototipo

### Concepto: "Ingeniería a cielo abierto"
El plano técnico del ingeniero + la luz del campo. Evita los clichés del rubro (hojas verdes,
fondos blancos, tarjetas genéricas). Se apoya en lo que la empresa sí dice de sí misma:
"ingenieros y técnicos de campo" (bio de Instagram) y el foco agro (nombre + bombeo solar).

### Paleta (medida del logo original)
| Token | Hex | Uso |
|---|---|---|
| `--sol` | #FEC917 | Único color de acción (botones principales, datos clave) |
| `--azul` / `--azul-hondo` / `--pizarra` | #1F6ED1 / #0D4FA1 / #284766 | Lo técnico: diagramas, etiquetas, estados |
| `--grafito-800` | #16191C | Fondo oscuro principal (derivado del gris del logotipo #333435) |
| `--papel` | #F3F0E8 | Secciones claras: tierra / plano impreso |

Regla: el amarillo nunca se usa como texto sobre fondo claro (no tiene contraste suficiente).

### Tipografía
- **Archivo** (variable, ancho 62–125 %): títulos en versión ancha (`font-stretch: 112–125%`).
  Geométrica e industrial, dialoga con la "Λ" del logotipo.
- **IBM Plex Mono**: etiquetas técnicas (`.etiqueta`), estética de ficha técnica.
- Ambas con licencia libre (OFL), alojadas en el proyecto.

### Recursos gráficos
- **Triángulo del logo** como viñeta (`.triangulo`).
- **Arco del sol**: estaba en el hero; desde el 2026-12-02 vive en la intro (ver abajo).
- **Diagrama de bombeo**: explica el sistema en 4 partes; cada paso resalta su parte.
  Rotulado "esquema ilustrativo" para no confundirlo con una obra real.
- **Marcos con trama técnica** para las fotos pendientes: el prototipo se ve terminado sin usar fotos de stock.

### Textos de los dos llamados a la acción
- "Armá tu proyecto solar" en vez de "Simular mi proyecto": "simular" promete números que todavía no podemos dar.
- "Hablar con un técnico" en vez de "Hablar con un asesor": transmite más confianza.
  **A confirmar** con la empresa que quien responde el WhatsApp es parte del equipo técnico.

### Tecnología: HTML/CSS/JS puro para el prototipo
- Node.js no está instalado; el prototipo es una página; mismo stack que los otros proyectos.
- `data/empresa.js` es `.js` y no `.json` para que funcione con doble clic (los navegadores bloquean `fetch` en `file://`).
- Migración a Astro prevista cuando sumemos páginas por servicio (SEO local) y el simulador.

## 2026-12-02 — Foto traslúcida en el hero
- `assets/img/hero-techo.jpg`: techo con paneles, de fondo (`.hero__foto`), a pedido del responsable del proyecto.
- Origen: Pexels 6961088, una de las fotos de stock que hoy usa agrosol.ar. **No es una obra de Agrosolar**:
  por eso va sin los operarios (recorte), con `alt=""` y con el aviso "imagen de portada ilustrativa" en el pie.
- Es la única excepción a "sin fotos de stock"; los marcos de obras siguen reservados para fotos reales.
  Reemplazarla por una obra propia cuando haya autorización (y quitar el aviso).

## 2026-12-02 — Intro y formulario (chat en pausa)
- **Intro "Un día de sol"**: reemplaza al arco del hero, que salía de pantalla sin llegar a verse. La casa en "Λ" es el
  triángulo del logo. No se muestra con movimiento reducido ni sin JS, y se puede saltar.
- **Formulario**: cinco pasos, sin guardar datos; el resumen sale por WhatsApp, email o impresión. Preguntas provisorias.
- **Presupuestos**: el cálculo existe pero está apagado (`presupuesto` en `data/empresa.js`) hasta tener valores de la empresa.
- **Chat (en pausa)**: escrito pero no cargado por `index.html`, por decisión del responsable. Base local + Gemini opcional por Google Apps Script (`servidor/apps-script/LEEME.md`), para no exponer la clave.
- **Textos**: se quitó "desde el relevamiento… puesta en marcha" y "en la región" por no estar confirmados.
- **Datos**: footer y JSON-LD se completan desde `data/empresa.js`; el HTML conserva respaldo sin JS.

## 2026-12-02 — Retoques para enviar la maqueta
- Se quitó el marco vacío del hero (ya está la foto de fondo) y Obras pasó de cinco a tres marcos.
- Franja superior "Maqueta de propuesta" (`.maqueta`, alto en `--maqueta-alto`). Se quita en el sitio oficial.
