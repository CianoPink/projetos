(function () {
  const grade = document.getElementById("grade");
  const filtros = document.getElementById("filtros");
  const conta = document.getElementById("conta");
  const dlg = document.getElementById("detalhe");
  const nav = document.getElementById("mainNav");
  let ativa = "todos";

  // Nome da loja
  ["marca", "marca-rodape", "marca-rodape-2"].forEach((id) => {
    document.getElementById(id).textContent = CONFIG.loja;
  });

  const linkZap = (texto) =>
    "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(texto);
  const msgProduto = (p) =>
    "Olá! Tenho interesse no traje " + p.nome + ", ref. " + p.codigo + ".";

  const msgGeral = "Olá! Vi o catálogo e gostaria de ajuda para escolher um traje.";
  ["zap-nav", "zap-hero", "zap-final"].forEach((id) => {
    document.getElementById(id).href = linkZap(msgGeral);
  });

  // Barra de navegação muda ao rolar
  const atualizaNav = () => nav.classList.toggle("nav-scrolled", window.scrollY > 50);
  window.addEventListener("scroll", atualizaNav, { passive: true });
  atualizaNav();

  // Animações de entrada (só se a biblioteca carregou)
  if (window.AOS) AOS.init({ duration: 1000, once: true, easing: "ease-out-cubic", offset: 100 });

  // Fotos: foto da peça, depois foto da categoria, depois o espaço dourado
  window.fotoFalhou = function (img) {
    const reserva = img.dataset.fb;
    if (reserva) { img.dataset.fb = ""; img.src = reserva; }
    else img.remove();
  };

  const GRAVATA =
    '<svg viewBox="0 0 64 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 4 L26 16 L4 28 Z M60 4 L38 16 L60 28 Z"/><rect x="26" y="10" width="12" height="12" rx="2"/></svg>';

  const fotoHtml = (p) =>
    '<span class="ph">' + GRAVATA + "<small>" + p.codigo + "</small></span>" +
    '<img src="' + p.foto + '" alt="' + p.nome + ", ref. " + p.codigo +
    '" loading="lazy" data-fb="imagens/padrao/' + p.categoria + '.webp" onerror="fotoFalhou(this)">';

  // Botões de categoria
  const categorias = [["todos", "Todos"]].concat(Object.entries(CATEGORIAS));
  filtros.innerHTML = categorias
    .map(([chave, nome]) =>
      '<button type="button" class="btn filter-btn" data-cat="' + chave +
      '" aria-pressed="' + (chave === ativa) + '">' + nome + "</button>")
    .join("");

  filtros.addEventListener("click", (e) => {
    const botao = e.target.closest("button[data-cat]");
    if (!botao) return;
    ativa = botao.dataset.cat;
    filtros.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === botao));
    render();
  });

  function render() {
    const lista = PRODUTOS.filter((p) => ativa === "todos" || p.categoria === ativa);
    grade.innerHTML = lista
      .map((p) =>
        '<div class="col-6 col-lg-3"><article class="item-card">' +
          '<button type="button" class="foto" data-cod="' + p.codigo + '" aria-label="Ampliar foto: ' + p.nome + '">' +
            fotoHtml(p) + '<span class="overlay" aria-hidden="true"><i class="bi bi-zoom-in"></i></span></button>' +
          '<div class="info">' +
            '<span class="tag">Ref. ' + p.codigo + "</span>" +
            "<h3>" + p.nome + "</h3>" +
            '<a class="btn btn-gold" href="' + linkZap(msgProduto(p)) + '" target="_blank" rel="noopener">Consultar disponibilidade</a>' +
          "</div></article></div>")
      .join("");
    conta.textContent = lista.length + (lista.length === 1 ? " peça" : " peças");
  }

  // Janela com a foto ampliada
  grade.addEventListener("click", (e) => {
    const botao = e.target.closest(".foto");
    if (!botao) return;
    const p = PRODUTOS.find((item) => item.codigo === botao.dataset.cod);
    if (!p) return;
    document.getElementById("d-foto").innerHTML = fotoHtml(p);
    document.getElementById("d-cat").textContent = CATEGORIAS[p.categoria] || "";
    document.getElementById("d-nome").textContent = p.nome;
    document.getElementById("d-cod").textContent = "Ref. " + p.codigo;
    document.getElementById("d-zap").href = linkZap(msgProduto(p));
    dlg.showModal();
  });
  document.getElementById("fechar").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  render();
})();
