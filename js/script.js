document.addEventListener("DOMContentLoaded", () => {
  
  // ====== FUNCIONALIDAD: MODO OSCURO CON PERSISTENCIA ======
  const darkModeToggle = document.getElementById("dark-mode-toggle");
  
  if (localStorage.getItem("modo-oscuro") === "true") {
    document.body.classList.add("dark-mode");
  }

  if (darkModeToggle) {
    darkModeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      
      if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("modo-oscuro", "true");
      } else {
        localStorage.setItem("modo-oscuro", "false");
      }
    });
  }


  // ====== FUNCIONALIDAD: INTERACTIVIDAD DEL DASHBOARD ======
  // La rueda vertical pasa los juegos de una tarjeta en una tarjeta. Al llegar al
  // primer o último juego la rueda vuelve a desplazar la página (antes la atrapaba),
  // y los gestos horizontales del trackpad quedan en manos del navegador.
  const dashboard = document.querySelector(".dashboard-slider");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (dashboard) {
    let pending = 0;
    let target = null;
    let idleTimer = 0;

    const cardStep = () => {
      const card = dashboard.querySelector(".card");
      const gap = parseFloat(getComputedStyle(dashboard).columnGap) || 0;
      return card ? card.offsetWidth + gap : dashboard.clientWidth;
    };

    dashboard.addEventListener("wheel", (e) => {
      if (window.innerWidth <= 768) return;
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;

      const max = dashboard.scrollWidth - dashboard.clientWidth;
      const from = target ?? dashboard.scrollLeft;
      const direction = Math.sign(e.deltaY);
      const step = cardStep();
      // Si queda menos de media tarjeta por recorrer, ya se está en el borde.
      if ((direction < 0 && from < step / 2) || (direction > 0 && from > max - step / 2)) return;

      e.preventDefault();
      // Firefox mide la rueda en líneas; se pasa a píxeles para que el umbral valga igual.
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      if (Math.sign(pending) !== direction) pending = 0;
      pending += delta;
      // Un trackpad manda pasos pequeños: se acumulan hasta sumar un movimiento claro.
      if (Math.abs(pending) < 40) return;
      pending = 0;

      target = Math.min(max, Math.max(0, from + direction * step));
      dashboard.scrollTo({ left: target, behavior: reducedMotion.matches ? "auto" : "smooth" });
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => { target = null; }, 400);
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

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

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


  // ====== FUNCIONALIDAD: ANIMACIONES SCROLL REVEAL ======
  const elementsToAnimate = document.querySelectorAll(".scroll-reveal");

  const observerOptions = {
    root: null, 
    threshold: 0.10 
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active"); 
      } else {
        entry.target.classList.remove("active"); 
      }
    });
  }, observerOptions);

  elementsToAnimate.forEach(element => {
    scrollObserver.observe(element);
  });

});