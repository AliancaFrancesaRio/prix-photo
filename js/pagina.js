// Monta a página a partir de dados/edicoes.js e dados/fotos.js. Não é preciso editar este arquivo.
(function () {
  const D = window.PRIX, F = window.FOTOS || {};
  const $ = (s) => document.querySelector(s);
  const el = (tag, attrs = {}, ...filhos) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) k === "texto" ? (n.textContent = v) : n.setAttribute(k, v);
    n.append(...filhos.filter(Boolean));
    return n;
  };
  const id = (a) => a.pasta.replace("/", "-");

  $("#titulo").textContent = D.titulo;
  $("#chamada").textContent = D.chamada;
  for (const campo of ["logo", "rodape"]) {
    const img = $("#" + campo);
    if (D[campo]) { img.onload = () => (img.hidden = false); img.src = D[campo]; }
  }

  /* visor de fotos */
  const visor = $("#visor"), grande = visor.querySelector("figure img"), legenda = visor.querySelector("figcaption");
  let serie = [], atual = 0;
  const mostrar = (i) => {
    atual = (i + serie.length) % serie.length;
    grande.src = serie[atual].src;
    grande.alt = serie[atual].alt;
    legenda.textContent = serie[atual].alt;
  };
  visor.querySelector(".fechar").onclick = () => visor.close();
  visor.querySelector(".anterior").onclick = () => mostrar(atual - 1);
  visor.querySelector(".proxima").onclick = () => mostrar(atual + 1);
  visor.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") mostrar(atual - 1);
    if (e.key === "ArrowRight") mostrar(atual + 1);
  });

  function galeria(a, ano) {
    const lista = F[a.pasta] && F[a.pasta].length ? F[a.pasta] : a.fotosExternas || [];
    if (!lista.length) return a.texto.length ? el("p", { class: "espera", texto: "Fotos em breve." }) : null;
    const fotos = lista.map((src, i) => ({
      src, alt: `${a.nome}${a.serie ? ", " + a.serie : ""} (${ano}), foto ${i + 1} de ${lista.length}`,
    }));
    const caixa = el("div", { class: "galeria" });
    fotos.forEach((f, i) => {
      const img = el("img", { alt: f.alt, loading: "lazy" });
      const botao = el("button", { type: "button", "aria-label": "Ampliar: " + f.alt }, img);
      // cada foto mantém a proporção original, sem cortes
      img.onload = () => {
        const r = img.naturalWidth / img.naturalHeight;
        const altura = lista.length === 1 ? 520 : 280;
        botao.style.flex = `${r} 1 ${Math.round(r * altura)}px`;
        if (lista.length === 1) botao.style.maxWidth = Math.min(img.naturalWidth, Math.round(r * altura)) + "px";
      };
      img.onerror = () => botao.remove();
      img.src = f.src;
      botao.onclick = () => {
        serie = fotos; visor.querySelector(".passos").hidden = fotos.length < 2;
        mostrar(i); visor.showModal();
      };
      caixa.append(botao);
    });
    return caixa;
  }

  for (const ed of D.edicoes) {
    $("#anos").append(el("a", { href: "#ano-" + ed.ano, texto: ed.ano }));

    const coluna = el("div", {}, el("h2", { texto: ed.ano }),
      el("ul", {}, ...ed.artistas.map((a) => el("li", {}, el("a", { href: "#" + id(a), texto: a.nome })))));
    coluna.style.setProperty("--cor", ed.cor);
    $("#indice").append(coluna);

    const secao = el("section", { class: "edicao", id: "ano-" + ed.ano },
      el("header", {}, el("h2", { texto: ed.ano }), el("p", { texto: ed.edicao + " Prix Photo" })));
    secao.style.setProperty("--cor", ed.cor);

    for (const a of ed.artistas) {
      const ficha = el("div", { class: "ficha" },
        el("h3", { texto: a.nome }),
        el("p", { class: "colocacao", texto: a.colocacao }),
        a.serie && el("p", { class: "serie", texto: a.serie }),
        a.subtitulo && el("p", { class: "subtitulo", texto: a.subtitulo }));
      const texto = a.texto.length ? el("div", { class: "texto", id: "texto-" + id(a) },
        ...a.texto.map((t) => el("p", { class: t.tipo, texto: t.conteudo }))) : null;
      secao.append(el("article", { class: "artista", id: id(a) }, ficha, el("div", {}, galeria(a, ed.ano), texto)));
    }
    $("#edicoes").append(secao);
  }

  /* textos longos começam recolhidos */
  document.fonts.ready.then(() => {
    for (const t of document.querySelectorAll(".texto")) {
      const limite = parseFloat(getComputedStyle(t).fontSize) * 18;
      if (t.scrollHeight <= limite) continue;
      t.classList.add("recolhido");
      const b = el("button", { type: "button", class: "mais", "aria-expanded": "false", "aria-controls": t.id, texto: "Ler o texto completo" });
      b.onclick = () => {
        const fechado = t.classList.toggle("recolhido");
        b.textContent = fechado ? "Ler o texto completo" : "Recolher o texto";
        b.setAttribute("aria-expanded", String(!fechado));
        if (fechado) t.closest(".artista").scrollIntoView();
      };
      t.after(b);
    }
    // links diretos para um artista ou ano
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  });
})();
