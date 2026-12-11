(function () {
  const parametros = new URLSearchParams(window.location.search);
  const grupo = GRUPOS.find((item) => item.id === parametros.get("grupo"));

  if (!grupo) {
    window.location.replace("index.html");
    return;
  }

  const whatsappUrl = (mensagem) =>
    "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(mensagem);
  const mensagemGeral = "Olá! Vi a coleção " + grupo.titulo + " da " + CONFIG.loja +
    " e gostaria de ajuda para escolher um traje.";
  document.title = grupo.titulo + " — Maison Gala";
  document.getElementById("marca").textContent = CONFIG.loja;
  document.getElementById("marca-rodape").textContent = CONFIG.loja;
  document.getElementById("ano").textContent = new Date().getFullYear();
  document.getElementById("collection-title").textContent = grupo.titulo;
  document.getElementById("collection-description").textContent = grupo.descricao;
  document.getElementById("collection-cover").src = grupo.heroFoto || grupo.foto;
  document.getElementById("collection-cover").alt = "";
  document.getElementById("collection-whatsapp").href = whatsappUrl(mensagemGeral);
  document.getElementById("zap-nav").href = whatsappUrl(mensagemGeral);
  document.getElementById("zap-flutuante").href = whatsappUrl(mensagemGeral);

  document.querySelectorAll("#menu-colecao .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("menu-colecao");
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });

  document.getElementById("section-nav").innerHTML = grupo.sections.map((secao) =>
    '<a class="d-inline-flex flex-shrink-0 align-items-center" href="#' + secao.id + '">' + secao.titulo + '</a>'
  ).join("");

  document.getElementById("collection-sections").innerHTML = grupo.sections.map((secao) =>
    '<section class="collection-section-block" id="' + secao.id + '">' +
      '<div class="row align-items-end g-3 section-heading">' +
        '<div class="col-12 col-lg-6"><span class="eyebrow">' + grupo.titulo + '</span><h2 class="display-serif">' + secao.titulo + '</h2></div>' +
        '<p class="col-12 col-lg-6">' + secao.descricao + '</p>' +
      '</div>' +
      '<div class="row row-cols-2 row-cols-lg-3 row-cols-xl-4 g-3 style-grid">' + secao.produtos.map((produto) => {
        const categoria = (secao.id + " " + secao.titulo).toLowerCase();
        const tipoPeca = categoria.includes("acessor") || categoria.includes("complemento") ? "esse acessório"
          : categoria.includes("vestido") || categoria.includes("daminhas") ? "esse vestido"
          : categoria.includes("pajens") ? "esse traje infantil"
          : categoria.includes("smoking") ? "esse smoking"
          : categoria.includes("terno") || categoria.includes("casamento") ? "esse terno"
          : categoria.includes("fraque") ? "esse fraque"
          : "essa peça";
        const mensagem = "Olá! Gostaria de perguntar sobre " + tipoPeca + ": " + produto.nome +
          " (ref. " + produto.ref + "), da coleção " + grupo.titulo + ". Poderiam me informar os detalhes e a disponibilidade?";
        const temGaleria = Array.isArray(produto.fotos) && produto.fotos.length > 0;
        return '<div class="col"><article class="style-card h-100' + (temGaleria ? ' style-card-has-gallery' : '') + '"' + (temGaleria ? ' data-product-ref="' + produto.ref + '"' : '') + '>' +
          '<div class="style-photo' + (temGaleria ? ' style-photo-clickable' : '') + '">' +
            (temGaleria ? '<button class="style-photo-open" type="button" data-product-ref="' + produto.ref + '" aria-label="Ver mais fotos de ' + produto.nome + '">' : '<div>') +
              '<img src="' + produto.foto + '" alt="Imagem de referência: ' + produto.nome + '" loading="lazy">' +
              '<span class="style-photo-label">' + (temGaleria ? 'Ver fotos <i class="bi bi-images" aria-hidden="true"></i>' : 'Imagem de referência') + '</span>' +
            (temGaleria ? '</button>' : '</div>') +
          '<div class="style-card-info d-flex flex-column">' +
            '<span class="style-reference">Ref. ' + produto.ref + '</span>' +
            '<h3>' + produto.nome + '</h3>' +
            '<p>' + produto.descricao + '</p>' +
            '<a class="ask-piece-link btn-gold d-flex align-items-center justify-content-center gap-2 mt-auto" href="' + whatsappUrl(mensagem) + '" target="_blank" rel="noopener noreferrer"><i class="bi bi-whatsapp" aria-hidden="true"></i> Perguntar sobre ' + tipoPeca + '</a>' +
          '</div>' +
        '</article></div>';
      }).join("") + '</div>' +
    '</section>'
  ).join("");
  const productModalElement = document.getElementById("product-modal");
  if (productModalElement) {
    const productModal = bootstrap.Modal.getOrCreateInstance(productModalElement);
    const mainImage = document.getElementById("product-modal-image");
    const thumbnailContainer = document.getElementById("product-modal-thumbnails");
    const photoViewer = document.getElementById("photo-viewer");
    const viewerImage = document.getElementById("photo-viewer-image");
    const viewerCount = document.getElementById("photo-viewer-count");
    let activePhotoIndex = 0;
    let activeProduct = null;

    const showPhoto = (photo, index) => {
      activePhotoIndex = index;
      mainImage.src = photo;
      mainImage.alt = "Imagem " + (index + 1) + " de " + activeProduct.nome;
      thumbnailContainer.querySelectorAll("button").forEach((button, buttonIndex) => {
        button.setAttribute("aria-pressed", String(buttonIndex === index));
      });
    };

    const showViewerPhoto = (index) => {
      activePhotoIndex = (index + activeProduct.fotos.length) % activeProduct.fotos.length;
      viewerImage.src = activeProduct.fotos[activePhotoIndex];
      viewerImage.alt = "Imagem " + (activePhotoIndex + 1) + " de " + activeProduct.nome;
      viewerCount.textContent = (activePhotoIndex + 1) + " / " + activeProduct.fotos.length;
    };
    const closeViewer = () => {
      photoViewer.classList.remove("is-open");
      photoViewer.setAttribute("aria-hidden", "true");
      viewerImage.removeAttribute("src");
      document.getElementById("product-modal-image-button").focus();
    };
    const openViewer = () => {
      if (!activeProduct) return;
      showViewerPhoto(activePhotoIndex);
      photoViewer.classList.add("is-open");
      photoViewer.setAttribute("aria-hidden", "false");
      photoViewer.querySelector(".photo-viewer-close").focus();
    };

    document.getElementById("collection-sections").addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      const card = event.target.closest(".style-card-has-gallery");
      if (!card) return;
      activeProduct = grupo.sections.flatMap((section) => section.produtos)
        .find((product) => product.ref === card.dataset.productRef);
      if (!activeProduct || !activeProduct.fotos) return;
      document.getElementById("product-modal-reference").textContent = "Ref. " + activeProduct.ref;
      document.getElementById("product-modal-title").textContent = activeProduct.nome;
      document.getElementById("product-modal-description").textContent = activeProduct.descricao;
      document.getElementById("product-modal-whatsapp").href = whatsappUrl(
        "Olá! Gostaria de consultar a disponibilidade de " + activeProduct.nome + " (ref. " + activeProduct.ref + ") da coleção " + grupo.titulo + "."
      );
      thumbnailContainer.innerHTML = activeProduct.fotos.map((photo, index) =>
        '<button type="button" class="product-thumbnail" aria-label="Mostrar foto ' + (index + 1) + '" aria-pressed="' + (index === 0) + '" data-photo-index="' + index + '"><img src="' + photo + '" alt=""></button>'
      ).join("");
      showPhoto(activeProduct.fotos[0], 0);
      productModal.show();
    });

    thumbnailContainer.addEventListener("click", (event) => {
      const button = event.target.closest("[data-photo-index]");
      if (button && activeProduct) showPhoto(activeProduct.fotos[Number(button.dataset.photoIndex)], Number(button.dataset.photoIndex));
    });
    document.getElementById("product-modal-image-button").addEventListener("click", openViewer);
    photoViewer.querySelector(".photo-viewer-close").addEventListener("click", closeViewer);
    photoViewer.querySelector(".photo-viewer-previous").addEventListener("click", () => showViewerPhoto(activePhotoIndex - 1));
    photoViewer.querySelector(".photo-viewer-next").addEventListener("click", () => showViewerPhoto(activePhotoIndex + 1));
    photoViewer.addEventListener("click", (event) => {
      if (event.target === photoViewer) closeViewer();
    });
    document.addEventListener("keydown", (event) => {
      if (!photoViewer.classList.contains("is-open")) return;
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") showViewerPhoto(activePhotoIndex - 1);
      if (event.key === "ArrowRight") showViewerPhoto(activePhotoIndex + 1);
    });
    productModalElement.addEventListener("hidden.bs.modal", () => {
      if (photoViewer.classList.contains("is-open")) closeViewer();
      mainImage.removeAttribute("src");
    });
  }

})();
