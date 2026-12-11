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
        return '<div class="col"><article class="style-card h-100">' +
          '<div class="style-photo"><img src="' + produto.foto + '" alt="Imagem de referência: ' + produto.nome + '" loading="lazy">' +
            '<span class="style-photo-label">Imagem de referência</span></div>' +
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
})();
