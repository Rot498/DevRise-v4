/* =========================================================
   DevRise — página de projetos: filtro + modal de detalhes
   ========================================================= */

const botoes = document.querySelectorAll(".filtros button");
const cards = document.querySelectorAll(".projetos-grid .card");
const status = document.getElementById("resultado-filtro");
const nomes = { web: "Sites", sistema: "Sistemas", dashboard: "Dashboards", app: "Apps", jogo: "Jogos" };

/* ---------- Contagem por categoria nos botões ---------- */
botoes.forEach(botao => {
  const cat = botao.dataset.filter;
  const total = cat === "todos"
    ? cards.length
    : [...cards].filter(c => c.dataset.category === cat).length;
  const span = botao.querySelector(".count");
  if (span) span.textContent = `(${total})`;
  if (total === 0 && cat !== "todos") botao.hidden = true;
});

/* ---------- Filtro ---------- */
function filtrar(categoria, atualizarUrl = true) {
  let visiveis = 0;
  botoes.forEach(b => {
    const ativo = b.dataset.filter === categoria;
    b.classList.toggle("active", ativo);
    b.setAttribute("aria-pressed", String(ativo));
  });

  cards.forEach(card => {
    const mostrar = categoria === "todos" || card.dataset.category === categoria;
    card.hidden = !mostrar;
    if (mostrar) {
      card.style.animationDelay = `${visiveis * 0.05}s`;
      card.style.animation = "none";
      void card.offsetHeight; // reinicia a animação
      card.style.animation = "";
      visiveis++;
    }
  });

  if (status) {
    const nome = categoria === "todos" ? "todos os projetos" : nomes[categoria];
    status.textContent = `${visiveis} projeto(s) exibido(s): ${nome}.`;
  }

  if (atualizarUrl) {
    const url = new URL(location.href);
    if (categoria === "todos") url.searchParams.delete("filter");
    else url.searchParams.set("filter", categoria);
    history.replaceState(null, "", url);
  }
}

botoes.forEach(b => b.addEventListener("click", () => filtrar(b.dataset.filter)));

// Filtro vindo da URL (ex.: projetos.html?filter=web)
const filtroUrl = new URLSearchParams(location.search).get("filter");
if (filtroUrl && [...botoes].some(b => b.dataset.filter === filtroUrl)) {
  filtrar(filtroUrl, false);
}

/* ---------- Modal ---------- */
const modal = document.getElementById("modal");
const mMedia = document.getElementById("modal-media");
const mTag = document.getElementById("modal-tag");
const mTitle = document.getElementById("modal-title");
const mDesc = document.getElementById("modal-desc");
const mTech = document.getElementById("modal-tech");
const mRepo = document.getElementById("modal-repo");
const mDemo = document.getElementById("modal-demo");
const mCase = document.getElementById("modal-case");
let ultimoBotao = null;

function abrirModal(card) {
  const media = card.querySelector(".card-media");
  const tag = card.querySelector(".tag");

  mMedia.replaceChildren(...[...media.childNodes].map(n => n.cloneNode(true)));
  mMedia.className = media.className.replace("card-media", "modal-media");
  const img = mMedia.querySelector("img");
  if (img) img.loading = "eager";

  mTag.textContent = tag.textContent;
  mTag.className = tag.className;
  mTitle.textContent = card.querySelector("h3").textContent;
  mDesc.textContent = card.dataset.desc || card.querySelector("p").textContent;
  mTech.replaceChildren(...[...card.querySelectorAll(".card-tech li")].map(li => li.cloneNode(true)));

  const repo = card.dataset.repo;
  mRepo.href = repo || "https://github.com/Rot498";
  mRepo.lastChild.textContent = repo ? " Ver código" : " Meu GitHub";

  const estudo = card.dataset.case;
  mCase.hidden = !estudo;
  if (estudo) mCase.href = estudo;

  const demo = card.dataset.demo;
  mDemo.hidden = !demo;
  if (demo) mDemo.href = demo;

  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
  document.body.classList.add("modal-aberto");
}

function fecharModal() {
  if (modal.open) modal.close();
}

modal.addEventListener("close", () => {
  document.body.classList.remove("modal-aberto");
  if (ultimoBotao) ultimoBotao.focus();
});

document.querySelectorAll(".btn-detalhes").forEach(botao => {
  botao.addEventListener("click", () => {
    ultimoBotao = botao;
    abrirModal(botao.closest(".card"));
  });
});

modal.querySelector(".modal-close").addEventListener("click", fecharModal);

// Fechar clicando fora da caixa
modal.addEventListener("click", e => {
  if (e.target === modal) fecharModal();
});
