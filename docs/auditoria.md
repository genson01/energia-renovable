# Auditoría de la web actual — agrosol.ar

Revisada el 2026-12-01 (contenido, código fuente, CSS del tema, datos estructurados) + perfil público de Instagram.

## Información confirmada (publicada por la empresa)

| Dato | Valor | Fuente |
|---|---|---|
| Nombre | Agrosolar Energías Renovables | web |
| Servicios | Generación fotovoltaica · Bombeo solar (agricultura e industria) · Sistemas OnGrid e Híbridos (industria y hogar) · Distribución de productos ("distribuidores autorizados de marcas líderes") | web |
| Experiencia | "Más de 6 años en el rubro" | web |
| Equipo | "Desarrollo de proyectos con Ingenieros y técnicos de campo. Amplia experiencia en el rubro, confianza y responsabilidad." | Instagram (bio) |
| Teléfono / WhatsApp | +54 2494514349 | web |
| Email | agrosolartandil@gmail.com | web |
| Ubicación | "PAVON, TANDIL" (sin dirección exacta) | web |
| Instagram | @agrosolartandil — 1.307 seguidores | Instagram |
| Destacados IG | eventos · cotizar · Distribuidor · Instalaciones · Servicios | Instagram |

## Inferido (confirmar con la empresa)
- Fuerte orientación al agro/rural (nombre, bombeo solar).
- Dos públicos: cliente final y, por "Distribuidor", posiblemente instaladores/comercios (B2B).
- Publicaciones en IG: actividad en 2023, pausa, retoman en abril de 2026.

## Problemas detectados

### Confianza
- **Las 16 imágenes del sitio son de stock (Pexels)**, presentadas como "Nuestra Galería" y "Nuestros Proyectos". Ninguna es una obra real.

### Restos de plantilla visibles (SitioSimple / DonWeb)
- "Reservas", "Delivery y Take away" (plantilla de restaurante).
- "Pago y envío: A convenir", "Iniciar sesión / Crear cuenta" (plantilla de tienda).
- `Título del evento data-id-generation="event_title"` visible como texto.
- "28 de marzo 22hs" repetido en los 5 proyectos.
- "Escribe una breve descripción de tus imágenes." / "Indica los días y horarios de atención."

### Enlaces y funciones
- "Conoce más", "Conoce más sobre nosotros", "Política de privacidad" → `href="#"` (no llevan a ningún lado).
- **Instagram roto**: `whttps://www.instagram.com/...` (también en los datos estructurados `sameAs`).
- WhatsApp flotante sin mensaje inicial.
- Formulario con `action=""` (destino no verificable; no se probó para no enviar consultas falsas).

### SEO
- `<title>Inicio</title>`.
- Meta description genérica de plantilla ("Descubre nuestra web con lo mejor en servicios, productos y experiencias únicas para vos.").
- Sin "Tandil", "solar" ni "bombeo" en título/descripción.
- ~20 `<h1>` en la página (debería haber uno).
- Una sola URL: no hay páginas por servicio que posicionen.

### Identidad
- El logo es sólido (triángulo de 4 celdas amarillo/azules + logotipo geométrico con "Λ").
- La web no usa sus colores: amarillo del tema #F8DC6A (más pálido que el del logo, #FEC917) y los azules no aparecen.
- Tipografía Mulish, sin relación con el logotipo.

### Contenido
- Una línea por servicio. Sin proceso, marcas, garantías, cobertura geográfica, horarios ni dirección exacta.

## No se pudo verificar
- Fotos y textos de las publicaciones de Instagram (sin sesión iniciada solo se ve tipo y fecha).
- Si el formulario actual envía.
- Rendimiento medido (Lighthouse) de la web actual.
