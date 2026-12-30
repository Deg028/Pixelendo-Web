document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ====== FUNCIONALIDAD: MODO OSCURO CON PERSISTENCIA ======
  // El tema inicial ya lo aplicó el script del <head> (guardado o del sistema).
  // aria-pressed le dice a los lectores de pantalla si el modo oscuro está activo.
  const root = document.documentElement;
  const darkModeToggle = document.getElementById("dark-mode-toggle");

  if (darkModeToggle) {
    darkModeToggle.setAttribute("aria-pressed", String(root.classList.contains("dark-mode")));
    darkModeToggle.addEventListener("click", () => {
      const on = root.classList.toggle("dark-mode");
      darkModeToggle.setAttribute("aria-pressed", String(on));
      try { localStorage.setItem("modo-oscuro", String(on)); } catch (error) {}
    });
  }


  // ====== SECCIÓN ACTUAL EN EL MENÚ ======
  // Marca con aria-current la última sección que ya cruzó el tercio superior de la
  // pantalla ("Inicio" arriba del todo, la última sección al llegar al final).
  // Tras un clic en el menú se respeta la elección mientras dura el desplazamiento.
  const navLinks = Array.from(document.querySelectorAll('.navbar a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter((section) => section && section !== document.body);
  let navLock = 0;

  const markCurrent = (id) => {
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${id}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const updateCurrent = () => {
    if (Date.now() < navLock) return;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (atBottom && window.scrollY > 0) return markCurrent(sections[sections.length - 1].id);
    const line = window.innerHeight * 0.35;
    const passed = sections.filter((section) => section.getBoundingClientRect().top <= line);
    markCurrent(passed.length && window.scrollY > 40 ? passed[passed.length - 1].id : "inicio");
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      markCurrent(link.getAttribute("href").slice(1));
      navLock = Date.now() + 1000;
    });
  });

  let navFrame = 0;
  window.addEventListener("scroll", () => {
    cancelAnimationFrame(navFrame);
    navFrame = requestAnimationFrame(updateCurrent);
  }, { passive: true });
  updateCurrent();


  // ====== FUNCIONALIDAD: INTERACTIVIDAD DEL DASHBOARD ======
  const dashboard = document.querySelector(".dashboard-slider");

  if (dashboard) {
    const cards = dashboard.querySelectorAll(".card");
    const count = document.querySelector(".slider-count");
    const prevButtons = document.querySelectorAll('[data-slide="-1"]');
    const nextButtons = document.querySelectorAll('[data-slide="1"]');

    const cardStep = () => {
      const gap = parseFloat(getComputedStyle(dashboard).columnGap) || 0;
      return cards.length ? cards[0].offsetWidth + gap : dashboard.clientWidth;
    };
    const maxScroll = () => dashboard.scrollWidth - dashboard.clientWidth;
    const visibleCards = () => Math.max(1, Math.floor((dashboard.clientWidth + 1) / cardStep()));

    let target = null;
    let idleTimer = 0;

    // Mueve el carrusel a una posición; recuerda el destino mientras dura el desplazamiento
    // para que varios pasos seguidos se sumen en vez de partir de una posición a medias.
    const slideTo = (left) => {
      target = Math.min(maxScroll(), Math.max(0, left));
      dashboard.scrollTo({ left: target, behavior: reducedMotion.matches ? "auto" : "smooth" });
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => { target = null; }, 450);
    };

    // Contador "1–4 de 12" y botones desactivados en los extremos.
    const updateControls = () => {
      const step = cardStep();
      const first = Math.min(cards.length - 1, Math.round(dashboard.scrollLeft / step));
      const last = Math.min(cards.length, first + visibleCards());
      const range = last - first > 1 ? `${first + 1}–${last}` : `${first + 1}`;
      if (count) count.textContent = `${range} de ${cards.length}`;
      const atStart = dashboard.scrollLeft < step / 2;
      const atEnd = dashboard.scrollLeft > maxScroll() - step / 2;
      prevButtons.forEach((button) => { button.disabled = atStart; });
      nextButtons.forEach((button) => { button.disabled = atEnd; });
    };

    // Las flechas de la pantalla y la cruceta avanzan una página de juegos.
    document.querySelectorAll("[data-slide]").forEach((button) => {
      button.addEventListener("click", () => {
        const direction = Number(button.dataset.slide);
        const page = Math.max(1, visibleCards() - 1) * cardStep();
        slideTo((target ?? dashboard.scrollLeft) + direction * page);
      });
    });

    let frame = 0;
    dashboard.addEventListener("scroll", () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateControls);
    }, { passive: true });
    window.addEventListener("resize", updateControls);
    updateControls();

    // La rueda vertical pasa los juegos de una tarjeta en una tarjeta. Al llegar al
    // primer o último juego la rueda vuelve a desplazar la página, y los gestos
    // horizontales del trackpad quedan en manos del navegador.
    let pending = 0;

    dashboard.addEventListener("wheel", (e) => {
      if (window.innerWidth <= 768) return;
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;

      const from = target ?? dashboard.scrollLeft;
      const direction = Math.sign(e.deltaY);
      const step = cardStep();
      // Si queda menos de media tarjeta por recorrer, ya se está en el borde.
      if ((direction < 0 && from < step / 2) || (direction > 0 && from > maxScroll() - step / 2)) return;

      e.preventDefault();
      // Firefox mide la rueda en líneas; se pasa a píxeles para que el umbral valga igual.
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      if (Math.sign(pending) !== direction) pending = 0;
      pending += delta;
      // Un trackpad manda pasos pequeños: se acumulan hasta sumar un movimiento claro.
      if (Math.abs(pending) < 40) return;
      pending = 0;

      slideTo(from + direction * step);
    }, { passive: false });
  }

  // ====== TÍTULO VISIBLE EN CADA TARJETA ======
  // El panel de información asoma justo lo que mide el título de su juego.
  const setPeek = () => {
    document.querySelectorAll(".card-info-panel").forEach((panel) => {
      const title = panel.querySelector("h3");
      if (!title) return;
      const style = getComputedStyle(panel);
      const peek = title.offsetHeight + parseFloat(style.paddingTop) + parseFloat(style.borderTopWidth) + 8;
      panel.style.setProperty("--peek", `${peek}px`);
    });
  };
  setPeek();
  if (document.fonts) document.fonts.ready.then(setPeek);
  window.addEventListener("resize", setPeek);


  // ====== FUNCIONALIDAD: ANIMACIONES SCROLL REVEAL ======
  // Cada bloque aparece una sola vez: después de mostrarse se deja de observar,
  // así no se vuelve a esconder al salir de la pantalla.
  const elementsToAnimate = document.querySelectorAll(".scroll-reveal");

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        scrollObserver.unobserve(entry.target);
      }
    });
  }, { root: null, threshold: 0.1 });

  elementsToAnimate.forEach((element) => {
    scrollObserver.observe(element);
  });


  // ====== FORMULARIO DE CONTACTO (Formspree) ======
  // Se envía sin salir de la página. Si falla, el mensaje escrito se conserva.
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    const status = contactForm.querySelector(".form-status");
    const submit = contactForm.querySelector(".btn-submit");
    const say = (state, text) => {
      status.dataset.state = state;
      status.textContent = text;
    };

    // Errores en español debajo de cada campo (con JavaScript se apagan los globos del navegador).
    contactForm.noValidate = true;
    const fields = Array.from(contactForm.querySelectorAll("input, textarea"));

    const messageFor = (field) => {
      const v = field.validity;
      if (v.valid) return "";
      if (v.valueMissing) {
        return { name: "Escribe tu nombre.", email: "Escribe tu correo.", message: "Escribe tu mensaje." }[field.name];
      }
      if (field.name === "email") return "Revisa el correo: debe tener la forma nombre@correo.com.";
      return "Revisa este campo.";
    };

    const showError = (field) => {
      const text = messageFor(field);
      document.getElementById(`${field.id}-error`).textContent = text;
      if (text) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
      return !text;
    };

    fields.forEach((field) => {
      // Al corregir, el error desaparece en cuanto el campo es válido.
      field.addEventListener("input", () => {
        if (field.hasAttribute("aria-invalid")) showError(field);
      });
    });

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const invalid = fields.filter((field) => !showError(field));
      if (invalid.length) {
        invalid[0].focus();
        return;
      }

      if (contactForm.getAttribute("action").includes("TU_ID_DE_FORMSPREE")) {
        say("error", "El formulario todavía no está conectado, así que tu mensaje no se envió. Vuelve a intentarlo más adelante.");
        return;
      }

      const label = submit.textContent;
      submit.disabled = true;
      submit.textContent = "Enviando…";
      say("", "");

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        contactForm.reset();
        say("ok", "¡Mensaje enviado! Gracias por escribir.");
      } catch (error) {
        say("error", "No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo; lo que escribiste sigue aquí.");
      } finally {
        submit.disabled = false;
        submit.textContent = label;
      }
    });
  }

});
