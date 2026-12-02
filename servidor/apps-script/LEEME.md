# Conectar el chat a Gemini

> **En pausa:** la página hoy no carga el chat. Para reactivarlo, en `index.html` agregar
> `<link rel="stylesheet" href="css/chat.css">` y, después de `data/empresa.js`,
> `<script src="data/conocimiento.js"></script>` y (al final) `<script src="js/chat.js"></script>`.

Sin estos pasos, el chat responde con `data/conocimiento.js`.

1. Crear una clave de Gemini API en <https://aistudio.google.com>.
2. En <https://script.google.com>, crear un proyecto y pegar `Codigo.gs`.
3. Configuración del proyecto → Propiedades del script → agregar `GEMINI_API_KEY` con la clave.
   **Nunca** pegarla en `Codigo.gs`, en la web ni en GitHub.
4. Implementar → Nueva implementación → Aplicación web. Ejecutar como: **yo**. Acceso: **cualquier persona**.
5. Copiar la URL que termina en `/exec` en `data/empresa.js` → `chat.endpoint`.
6. Probar en la web. Los errores se ven en Apps Script → Ejecuciones.

- **Estado:** escrito según la documentación, todavía sin probar con una clave real.
- **Privacidad:** en el plan gratuito, Google usa el contenido para mejorar sus productos. Para el sitio
  definitivo conviene el plan pago y mencionarlo en la política de privacidad.
- **Costo:** `Codigo.gs` limita a 15 consultas por minuto y 400 por día. La URL es pública: conviene poner
  además un límite de gasto en la cuenta de Google.
- Al cambiar un dato de contacto, actualizarlo también en `INSTRUCCIONES`.
