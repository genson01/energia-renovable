/* ==========================================================================
   MAIN — comportamiento de la portada
   --------------------------------------------------------------------------
   Cada bloque es independiente: si un elemento no existe en la página,
   su función simplemente no hace nada. Así se puede reutilizar este archivo
   en otras páginas del sitio.
   ========================================================================== */

(function () {
  "use strict";

  const DATOS = window.AGROSOLAR || {};
  const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------
     1. WhatsApp con mensaje según la sección
     El HTML trae href="https://wa.me/NUMERO" como respaldo (funciona sin JS).
     Acá le agregamos el texto inicial definido en data/empresa.js.
     ------------------------------------------------------------------ */
  function prepararWhatsApp() {
    const numero = DATOS.contacto && DATOS.contacto.whatsapp;
    const mensajes = DATOS.mensajesWhatsApp || {};
    if (!numero) return;

    document.querySelectorAll("[data-wa]").forEach(function (enlace) {
      const clave = enlace.dataset.wa;
      const texto = mensajes[clave] || mensajes.general || "";
      enlace.href = "https://wa.me/" + numero + (texto ? "?text=" + encodeURIComponent(texto) : "");
      enlace.target = "_blank";
      enlace.rel = "noopener";
      if (!enlace.querySelector(".sr-only")) {
        enlace.insertAdjacentHTML("beforeend", '<span class="sr-only"> (abre WhatsApp)</span>');
      }
    });
  }

  /* ------------------------------------------------------------------
     2. Menú móvil accesible
     ------------------------------------------------------------------ */
  function prepararMenu() {
    const boton = document.querySelector("[data-hamburguesa]");
    const menu = document.querySelector("[data-menu]");
    const header = document.querySelector("[data-header]");
    if (!boton || !menu) return;

    const etiqueta = boton.querySelector(".sr-only");

    function cambiar(abrir) {
      boton.setAttribute("aria-expanded", String(abrir));
      menu.classList.toggle("is-abierto", abrir);
      header.classList.toggle("menu-abierto", abrir);
      document.body.classList.toggle("sin-scroll", abrir);
      if (etiqueta) etiqueta.textContent = abrir ? "Cerrar menú" : "Abrir menú";
    }

    boton.addEventListener("click", function () {
      cambiar(boton.getAttribute("aria-expanded") !== "true");
    });
    // Cerrar al elegir una opción
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) cambiar(false);
    });
    // Cerrar con Escape y devolver el foco al botón
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && boton.getAttribute("aria-expanded") === "true") {
        cambiar(false);
        boton.focus();
      }
    });
    // Si se agranda la ventana con el menú abierto, cerrarlo
    window.matchMedia("(min-width: 961px)").addEventListener("change", function (mq) {
      if (mq.matches) cambiar(false);
    });
  }

  /* ------------------------------------------------------------------
     3. Header sólido al bajar + enlace activo según la sección visible
     ------------------------------------------------------------------ */
  function prepararHeader() {
    const header = document.querySelector("[data-header]");
    if (!header) return;

    function actualizar() {
      header.classList.toggle("is-solido", window.scrollY > 24);
    }
    actualizar();
    window.addEventListener("scroll", actualizar, { passive: true });

    const enlaces = document.querySelectorAll(".nav__link[href^='#']");
    if (!("IntersectionObserver" in window) || !enlaces.length) return;

    const porId = {};
    enlaces.forEach(function (a) { porId[a.getAttribute("href").slice(1)] = a; });

    const observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        const enlace = porId[entrada.target.id];
        if (enlace && entrada.isIntersecting) {
          enlaces.forEach(function (a) { a.classList.remove("is-activo"); a.removeAttribute("aria-current"); });
          enlace.classList.add("is-activo");
          enlace.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    Object.keys(porId).forEach(function (id) {
      const seccion = document.getElementById(id);
      if (seccion) observador.observe(seccion);
    });
  }

  /* ------------------------------------------------------------------
     4. Aparición suave al hacer scroll
     ------------------------------------------------------------------ */
  function prepararRevelado() {
    const elementos = document.querySelectorAll("[data-revelar]");
    if (!("IntersectionObserver" in window) || movimientoReducido.matches) {
      elementos.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    const observador = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          obs.unobserve(entrada.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    elementos.forEach(function (el) { observador.observe(el); });
  }

  /* ------------------------------------------------------------------
     5. Arco del sol en el hero
     Al cargar, el sol "amanece". Luego avanza por el arco a medida que
     se baja por la página: comunica "generación durante el día".
     ------------------------------------------------------------------ */
  function prepararSol() {
    const hero = document.querySelector("[data-hero]");
    const arco = document.querySelector("[data-arco]");
    const estela = document.querySelector("[data-estela]");
    const sol = document.querySelector("[data-sol]");
    if (!hero || !arco || !sol || !arco.getTotalLength) return;

    const largo = arco.getTotalLength();
    const INICIO = 0.22;   // posición tras el "amanecer" (~08:30)
    const RECORRIDO = 0.4; // cuánto avanza con el scroll del hero
    let actual = 0;
    let objetivo = INICIO;
    let corriendo = false;

    function ubicar(t) {
      const p = arco.getPointAtLength(largo * t);
      sol.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")");
      if (estela) estela.style.strokeDashoffset = String(1 - t);
    }

    if (movimientoReducido.matches) { ubicar(0.42); return; }

    function cuadro() {
      actual += (objetivo - actual) * 0.08;   // suavizado
      ubicar(actual);
      if (Math.abs(objetivo - actual) > 0.0005) {
        requestAnimationFrame(cuadro);
      } else {
        corriendo = false;
      }
    }
    function animar() {
      if (!corriendo) { corriendo = true; requestAnimationFrame(cuadro); }
    }

    function alScroll() {
      const alto = hero.offsetHeight || 1;
      const progreso = Math.min(Math.max(window.scrollY / alto, 0), 1);
      objetivo = INICIO + progreso * RECORRIDO;
      animar();
    }

    ubicar(0);
    window.addEventListener("scroll", alScroll, { passive: true });
    // Pequeña espera para que el amanecer se vea después de pintar la página
    setTimeout(alScroll, 250);
  }

  /* ------------------------------------------------------------------
     6. Diagrama de bombeo: cada paso resalta su parte del esquema
     ------------------------------------------------------------------ */
  function prepararDiagrama() {
    const pasos = document.querySelectorAll("[data-paso]");
    const diagrama = document.querySelector("[data-diagrama]");
    if (!pasos.length || !diagrama) return;

    function activar(parte) {
      pasos.forEach(function (p) {
        p.setAttribute("aria-pressed", String(p.dataset.paso === parte));
      });
      if (parte) diagrama.setAttribute("data-activa", parte);
      else diagrama.removeAttribute("data-activa");
    }

    pasos.forEach(function (paso) {
      paso.addEventListener("click", function () {
        const yaActivo = paso.getAttribute("aria-pressed") === "true";
        activar(yaActivo ? null : paso.dataset.paso);
      });
      // En escritorio también al pasar el mouse
      paso.addEventListener("mouseenter", function () {
        if (window.matchMedia("(hover: hover)").matches) activar(paso.dataset.paso);
      });
    });
    const lista = document.querySelector("[data-pasos]");
    if (lista) {
      lista.addEventListener("mouseleave", function () {
        if (window.matchMedia("(hover: hover)").matches) activar(null);
      });
    }
  }

  prepararWhatsApp();
  prepararMenu();
  prepararHeader();
  prepararRevelado();
  prepararSol();
  prepararDiagrama();
})();
