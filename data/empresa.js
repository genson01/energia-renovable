/* ==========================================================================
   DATOS DE LA EMPRESA — fuente única de verdad
   --------------------------------------------------------------------------
   Todo dato de contacto o comercial vive acá. El HTML y el JS lo leen desde
   window.AGROSOLAR, así que para cambiar un teléfono o un mensaje de WhatsApp
   se edita SOLO este archivo. (Los valores escritos en index.html son el
   respaldo para quien navega sin JavaScript.)

   Cada dato indica de dónde salió:
     "web"       → publicado en agrosol.ar (revisado 01/12/2026)
     "instagram" → publicado en @agrosolartandil (revisado 01/12/2026)
     null        → PENDIENTE de confirmar con la empresa (no se muestra)

   Por qué es un archivo .js y no .json: así el prototipo funciona abriendo
   index.html con doble clic (los navegadores bloquean fetch() de archivos
   locales). Si más adelante migramos a Astro, esto pasa a ser un .json igual.
   ========================================================================== */

window.AGROSOLAR = {
  nombre: "Agrosolar Energías Renovables",

  contacto: {
    // fuente: web (barra superior y botón flotante)
    whatsapp: "542494514349",
    telefonoVisible: "+54 249 451-4349",
    telefonoHref: "+542494514349",
    // fuente: web
    email: "agrosolartandil@gmail.com",
    localidad: "Tandil",
    provincia: "Buenos Aires",
    // fuente: web — el texto original es "PAVON, TANDIL". Falta la dirección exacta.
    direccion: "Pavón, Tandil",
    mapaUrl: "https://www.google.com/maps/search/?api=1&query=Pav%C3%B3n%2C+Tandil",
    // PENDIENTE: la web actual tiene el texto de ejemplo de la plantilla
    horarios: null,
  },

  redes: {
    // fuente: web/instagram (en la web actual este enlace está roto: "whttps://")
    instagram: "https://www.instagram.com/agrosolartandil/",
    instagramVisible: "@agrosolartandil",
    // PENDIENTE: no encontramos una página de Facebook oficial
    facebook: null,
  },

  /* Mensajes iniciales de WhatsApp según desde dónde consulta la persona.
     En el HTML se usan así:  <a data-wa="bombeo">…</a>
     Si una clave no existe, se usa "general". */
  mensajesWhatsApp: {
    general:  "Hola Agrosolar, les escribo desde la web. Quisiera hacer una consulta.",
    tecnico:  "Hola Agrosolar, quisiera hablar con alguien del equipo técnico sobre un proyecto solar.",
    hogar:    "Hola Agrosolar, me interesa una instalación solar para mi casa. ¿Me pueden asesorar?",
    empresa:  "Hola Agrosolar, me interesa una instalación solar para mi empresa o comercio. ¿Me pueden asesorar?",
    bombeo:   "Hola Agrosolar, me interesa un sistema de bombeo solar para el campo. ¿Me pueden asesorar?",
    distribucion: "Hola Agrosolar, quisiera consultar por la distribución de productos.",
    proyectos: "Hola Agrosolar, vi sus proyectos en la web y quisiera consultar por uno similar.",
  },

  /* PRESUPUESTO: PENDIENTE. Mientras haya null, el formulario NO muestra números.
     Con horasSolPico y factorRendimiento muestra una potencia orientativa;
     con precioPorKwp (mínimo y máximo) suma un rango de precio. */
  presupuesto: {
    horasSolPico: null,       // horas por día, promedio anual de la zona
    factorRendimiento: null,  // entre 0 y 1 (descuenta pérdidas)
    precioPorKwp: null,       // [mínimo, máximo], instalado
    moneda: "USD",
  },

  /* CHAT (en pausa, la página no lo carga): URL del script de Google (ver servidor/apps-script/LEEME.md).
     Con null, el chat responde solo con data/conocimiento.js. */
  chat: { endpoint: null },
};
