/* =========================================================
   DevRise — script compartilhado por todas as páginas
   Menu mobile, link ativo, navbar ao rolar, reveal, ano,
   contadores e partículas do hero.
   ========================================================= */

document.documentElement.classList.add("js");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Ano atual no rodapé ---------- */
document.querySelectorAll(".current-year").forEach(el => {
  el.textContent = new Date().getFullYear();
});

/* ---------- Navbar com sombra ao rolar ---------- */
const navbar = document.querySelector(".navbar");
if (navbar) {
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Link ativo da página atual ---------- */
(function marcarPaginaAtual() {
  const atual = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    const destino = link.getAttribute("href").split("#")[0];
    if (destino === atual && !link.getAttribute("href").includes("#")) {
      link.setAttribute("aria-current", "page");
    }
  });
})();

/* ---------- Menu mobile acessível ---------- */
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("main-navigation");

function setMenu(aberto) {
  if (!toggle || !nav) return;
  nav.classList.toggle("open", aberto);
  document.body.classList.toggle("menu-open", aberto);
  toggle.setAttribute("aria-expanded", String(aberto));
  toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  const use = toggle.querySelector("use");
  if (use) use.setAttribute("href", aberto ? "#i-times" : "#i-bars");
}

if (toggle && nav) {
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setMenu(false);
  });
}

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach(el => revealObserver.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("active"));
}

/* ---------- Contadores animados ---------- */
function animarContador(el) {
  const alvo = parseInt(el.dataset.count, 10);
  const sufixo = el.dataset.suffix || "";
  if (prefersReducedMotion) { el.textContent = alvo + sufixo; return; }
  const duracao = 1400;
  const inicio = performance.now();
  function passo(agora) {
    const p = Math.min((agora - inicio) / duracao, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(alvo * eased) + sufixo;
    if (p < 1) requestAnimationFrame(passo);
  }
  requestAnimationFrame(passo);
}

const contadores = document.querySelectorAll("[data-count]");
if (contadores.length && "IntersectionObserver" in window) {
  const contObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animarContador(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.5 });
  contadores.forEach(el => contObserver.observe(el));
}

/* ---------- Partículas do hero ---------- */
function iniciarParticulas(canvas) {
  if (prefersReducedMotion) return;
  const ctx = canvas.getContext("2d");
  const CORES = ["168,85,247", "124,58,237", "192,132,252"];
  const DIST = 110;
  let largura = 0, altura = 0, particulas = [], rodando = true, rafId = null;

  function redimensionar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = canvas.offsetWidth;
    altura = canvas.offsetHeight;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const qtd = largura < 600 ? 28 : 55;
    particulas = Array.from({ length: qtd }, () => ({
      x: Math.random() * largura,
      y: Math.random() * altura,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      cor: CORES[Math.floor(Math.random() * CORES.length)],
      a: Math.random() * 0.5 + 0.2
    }));
  }

  function desenhar() {
    ctx.clearRect(0, 0, largura, altura);
    for (let i = 0; i < particulas.length; i++) {
      const p = particulas[i];
      for (let j = i + 1; j < particulas.length; j++) {
        const q = particulas[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < DIST * DIST) {
          const d = Math.sqrt(d2);
          ctx.strokeStyle = `rgba(168,85,247,${0.12 * (1 - d / DIST)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }
    particulas.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > largura) p.vx *= -1;
      if (p.y < 0 || p.y > altura) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.cor},${p.a})`;
      ctx.fill();
    });
    if (rodando) rafId = requestAnimationFrame(desenhar);
  }

  function pausar() { rodando = false; cancelAnimationFrame(rafId); }
  function retomar() { if (!rodando) { rodando = true; rafId = requestAnimationFrame(desenhar); } }

  redimensionar();
  let t;
  window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(redimensionar, 150); });

  // Economiza CPU/bateria: pausa quando o hero sai da tela ou a aba fica oculta
  new IntersectionObserver(([e]) => (e.isIntersecting ? retomar() : pausar())).observe(canvas);
  document.addEventListener("visibilitychange", () => (document.hidden ? pausar() : retomar()));

  desenhar();
}

document.querySelectorAll("canvas.particles").forEach(iniciarParticulas);

