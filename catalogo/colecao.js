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
  document.getElementById("zap-flutuante").href = whatsappUrl(mensagemGeral);

  document.getElementById("section-nav").innerHTML = grupo.sections.map((secao) =>
    '<a href="#' + secao.id + '">' + secao.titulo + '</a>'
  ).join("");

  document.getElementById("collection-sections").innerHTML = grupo.sections.map((secao) =>
    '<section class="collection-section-block" id="' + secao.id + '">' +
      '<div class="section-heading">' +
        '<div><span class="eyebrow">' + grupo.titulo + '</span><h2 class="display-serif">' + secao.titulo + '</h2></div>' +
        '<p>' + secao.descricao + '</p>' +
      '</div>' +
      '<div class="style-grid">' + secao.produtos.map((produto) => {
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
        return '<article class="style-card">' +
          '<div class="style-photo"><img src="' + produto.foto + '" alt="Imagem de referência: ' + produto.nome + '" loading="lazy">' +
            '<span class="style-photo-label">Imagem de referência</span></div>' +
          '<div class="style-card-info">' +
            '<span class="style-reference">Ref. ' + produto.ref + '</span>' +
            '<h3>' + produto.nome + '</h3>' +
            '<p>' + produto.descricao + '</p>' +
            '<a class="ask-piece-link btn-gold" href="' + whatsappUrl(mensagem) + '" target="_blank" rel="noopener noreferrer"><i class="bi bi-whatsapp" aria-hidden="true"></i> Perguntar sobre ' + tipoPeca + '</a>' +
          '</div>' +
        '</article>';
      }).join("") + '</div>' +
    '</section>'
  ).join("");
})();
