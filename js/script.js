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
  const dashboard = document.querySelector(".dashboard-slider");
  
  if (dashboard) {
    dashboard.addEventListener("wheel", (e) => {
      if (e.deltaY !== 0 && window.innerWidth > 768) {
        e.preventDefault();
        dashboard.scrollLeft += e.deltaY * 1.3;
      }
    }, { passive: false }); 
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