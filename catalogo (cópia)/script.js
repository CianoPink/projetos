(function () {
  const testimonialCarousel = document.getElementById("testimonial-carousel");
  if (testimonialCarousel) {
    const slides = Array.from(testimonialCarousel.querySelectorAll(".testimonial-slide"));
    const indicators = testimonialCarousel.querySelector(".testimonial-indicators");
    const count = testimonialCarousel.querySelector(".testimonial-count");
    let activeSlide = 0;

    indicators.innerHTML = slides.map((_, index) =>
      '<button class="testimonial-dot" type="button" aria-label="Mostrar depoimento ' +
      (index + 1) + ' de ' + slides.length + '" aria-pressed="' + (index === 0) + '" data-testimonial-index="' + index + '"></button>'
    ).join("");

    const showSlide = (index) => {
      activeSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.hidden = slideIndex !== activeSlide;
      });
      indicators.querySelectorAll(".testimonial-dot").forEach((dot, dotIndex) => {
        dot.setAttribute("aria-pressed", String(dotIndex === activeSlide));
      });
      count.textContent = (activeSlide + 1) + " / " + slides.length;
    };

    testimonialCarousel.querySelector("[data-testimonial-previous]").addEventListener("click", () => {
      showSlide(activeSlide - 1);
    });
    testimonialCarousel.querySelector("[data-testimonial-next]").addEventListener("click", () => {
      showSlide(activeSlide + 1);
    });
    indicators.addEventListener("click", (event) => {
      const dot = event.target.closest("[data-testimonial-index]");
      if (dot) showSlide(Number(dot.dataset.testimonialIndex));
    });
  }

  const cards = document.getElementById("home-cards");
  if (!cards) return;

  const whatsappUrl = "https://wa.me/" + CONFIG.whatsapp + "?text=" +
    encodeURIComponent("Olá! Gostaria de conhecer as coleções da " + CONFIG.loja + ".");

  document.getElementById("marca").textContent = CONFIG.loja;
  document.getElementById("marca-rodape").textContent = CONFIG.loja;
  document.getElementById("ano").textContent = new Date().getFullYear();
  document.getElementById("zap-nav").href = whatsappUrl;
  document.querySelectorAll("[data-zap-nav]").forEach((link) => { link.href = whatsappUrl; });
  document.getElementById("zap-footer").href = whatsappUrl;
  ["hero-whatsapp", "faq-whatsapp", "location-whatsapp", "closing-whatsapp"].forEach((id) => {
    const link = document.getElementById(id);
    if (link) link.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" +
      encodeURIComponent("Olá! Gostaria de agendar uma prova na " + CONFIG.loja + ".");
  });

  cards.innerHTML = GRUPOS.map((grupo) =>
    '<div class="col-12 col-md-6"><a class="home-card d-flex align-items-end" href="colecao.html?grupo=' + encodeURIComponent(grupo.id) + '">' +
      '<img src="' + grupo.foto + '" alt="" loading="lazy">' +
      '<span class="home-card-shade" aria-hidden="true"></span>' +
      '<span class="home-card-number">' + grupo.numero + ' <i class="bi bi-dash" aria-hidden="true"></i> 04</span>' +
      '<span class="home-card-copy d-flex flex-column align-items-start">' +
        '<span class="home-card-kicker">' + grupo.destaque + '</span>' +
        '<span class="home-card-title">' + grupo.titulo + '</span>' +
        '<span class="home-card-link d-inline-flex align-items-center">Explorar coleção <i class="bi bi-arrow-up-right ms-2" aria-hidden="true"></i></span>' +
      '</span>' +
    '</a></div>'
  ).join("");

  document.querySelectorAll("#menu-principal .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("menu-principal");
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });
})();
