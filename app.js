/* Constrói as páginas a partir de dados.js — não é preciso mexer aqui. */

const ICONES = {
  lapis: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',
  blocos: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/><path d="M11 7h4a2 2 0 0 1 2 2v4"/>',
  comando: '<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="11" r="0.8"/><circle cx="18" cy="13" r="0.8"/>',
  rato: '<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/>',
  livro: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
  som: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/>',
  parar: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  voltar: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  abrir: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
};

function svg(nome, tam = 24, extra = "") {
  return `<svg width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICONES[nome]}</svg>`;
}

function esc(t) {
  return String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

/* ---------- Ouvir (leitura em voz alta, pt-PT) ---------- */
function vozPT() {
  const vozes = speechSynthesis.getVoices();
  return vozes.find(v => v.lang === "pt-PT") || vozes.find(v => v.lang.startsWith("pt")) || null;
}

function falar(texto, botao) {
  if (!("speechSynthesis" in window)) return;
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
    return;
  }
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = "pt-PT";
  u.rate = 0.9;
  const v = vozPT();
  if (v) u.voice = v;
  if (botao) {
    botao.classList.add("a-falar");
    botao.querySelector(".rotulo").textContent = "Parar";
    u.onend = u.onerror = () => {
      botao.classList.remove("a-falar");
      botao.querySelector(".rotulo").textContent = "Ouvir";
    };
  }
  speechSynthesis.speak(u);
}

function botaoOuvir(texto) {
  if (!("speechSynthesis" in window)) return "";
  return `<button class="btn-ouvir" type="button" aria-label="Ouvir" data-texto="${esc(texto)}">${svg("som", 30)}<span class="rotulo">Ouvir</span></button>`;
}

/* ---------- Partes comuns ---------- */
function rodape() {
  const r = SITE.rodape;
  return `<footer class="rodape">
    <p><strong>${esc(r.linha1)}</strong></p>
    <p>${esc(r.linha2)} · <a href="${r.escolaLink}" target="_blank" rel="noopener">${esc(r.escola)}</a></p>
    <p>Contacto: <a href="mailto:${r.email}">${esc(r.email)}</a></p>
  </footer>`;
}

function menu(atual) {
  const itens = PAGINAS.map(p =>
    `<a href="${p.id}.html" class="menu-${p.cor}${p.id === atual ? " atual" : ""}"${p.id === atual ? ' aria-current="page"' : ""}>${svg(p.icone, 22)}${esc(p.nome)}</a>`
  ).join("");
  return `<nav class="menu" aria-label="Páginas">${itens}</nav>`;
}

/* ---------- Página inicial ---------- */
function paginaInicial() {
  const cartoes = PAGINAS.map(p => `
    <a class="cartao cor-${p.cor}" href="${p.id}.html">
      <span class="bolha">${svg(p.icone, 52)}</span>
      <span class="cartao-titulo">${esc(p.nome)}</span>
      <span class="cartao-texto">${esc(p.resumo)}</span>
    </a>`).join("");

  const leitura = SITE.saudacao + " " + PAGINAS.map(p => p.nome + ": " + p.resumo).join(" ");

  return `
  <header class="topo">
    <div>
      <p class="sobretitulo">${esc(SITE.titulo.toUpperCase())} · ${esc(SITE.subtitulo)}</p>
      <h1>${esc(SITE.saudacao)}</h1>
    </div>
    ${botaoOuvir(leitura)}
  </header>
  <main class="grelha">${cartoes}</main>`;
}

/* ---------- Página de uma área ---------- */
function paginaArea(p) {
  const cartoes = p.plataformas.map(pl => `
    <article class="plataforma">
      <h2>${esc(pl.nome)}</h2>
      <p>${esc(pl.descricao)}</p>
      <div class="acoes">
        <a class="btn-abrir cor-forte-${p.cor}" href="${pl.link}" target="_blank" rel="noopener">${svg("abrir", 26)}Abrir</a>
        ${botaoOuvir(pl.nome + ". " + pl.descricao)}
      </div>
    </article>`).join("");

  return `
  <header class="topo">
    <a class="btn-inicio" href="index.html">${svg("voltar", 28)}Início</a>
    ${botaoOuvir(p.nome + ". " + p.resumo)}
  </header>
  ${menu(p.id)}
  <section class="faixa cor-${p.cor}">
    <span class="bolha">${svg(p.icone, 48)}</span>
    <div>
      <h1>${esc(p.nome)}</h1>
      <p>${esc(p.resumo)}</p>
    </div>
  </section>
  <main class="grelha-plataformas">${cartoes}</main>`;
}

/* ---------- Arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const id = document.body.dataset.pagina;
  const raiz = document.getElementById("app");
  const p = PAGINAS.find(x => x.id === id);

  if (p) {
    document.title = p.nome + " · " + SITE.titulo;
    raiz.innerHTML = paginaArea(p) + rodape();
  } else {
    document.title = SITE.titulo;
    raiz.innerHTML = paginaInicial() + rodape();
  }

  raiz.addEventListener("click", e => {
    const b = e.target.closest(".btn-ouvir");
    if (b) falar(b.dataset.texto, b);
  });
  if ("speechSynthesis" in window) speechSynthesis.getVoices();
});
