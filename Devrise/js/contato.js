/* =========================================================
   DevRise — página de contato: validação e envio do formulário
   (abre o e-mail ou o WhatsApp com a mensagem pronta)
   ========================================================= */

const EMAIL_DESTINO = "devrise777@gmail.com";

// FORMSPREE: crie um formulário grátis em https://formspree.io e cole aqui só o código
// que aparece no endereço (ex.: https://formspree.io/f/abcdwxyz  ->  "abcdwxyz").
// Enquanto estiver vazio, o botão abre o aplicativo de e-mail do visitante.
const FORMSPREE_ID = "mkjbvjog";
const WHATS_DESTINO = "5511954688500";

const form = document.getElementById("contactForm");

if (form) {
  const campos = {
    nome: document.getElementById("nome"),
    email: document.getElementById("email"),
    tipo: document.getElementById("tipo"),
    mensagem: document.getElementById("mensagem")
  };
  const sucesso = document.getElementById("form-success");
  const contador = document.getElementById("contador");
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function mostrarErro(campo, msg) {
    const erro = document.getElementById(`erro-${campo.id}`);
    campo.classList.toggle("erro-field", Boolean(msg));
    campo.setAttribute("aria-invalid", msg ? "true" : "false");
    if (erro) erro.textContent = msg;
    return !msg;
  }

  function validar() {
    const nome = campos.nome.value.trim();
    const email = campos.email.value.trim();
    const mensagem = campos.mensagem.value.trim();

    const ok = [
      mostrarErro(campos.nome, nome.length < 2 ? "Informe seu nome." : ""),
      mostrarErro(campos.email, !email ? "Informe seu e-mail." : !regexEmail.test(email) ? "Informe um e-mail válido." : ""),
      mostrarErro(campos.mensagem, mensagem.length < 10 ? "Escreva sua mensagem (mínimo de 10 caracteres)." : "")
    ];

    // Leva o foco ao primeiro campo com erro
    const primeiro = [campos.nome, campos.email, campos.mensagem].find(c => c.getAttribute("aria-invalid") === "true");
    if (primeiro) primeiro.focus();
    return ok.every(Boolean);
  }

  function montarTexto() {
    const tipo = campos.tipo.value;
    return [
      `Nome: ${campos.nome.value.trim()}`,
      `E-mail: ${campos.email.value.trim()}`,
      tipo ? `Tipo de projeto: ${tipo}` : "",
      "",
      campos.mensagem.value.trim()
    ].filter((l, i) => l !== "" || i === 3).join("\n");
  }

  const btnEnviar = document.getElementById("btn-enviar");
  const textoSucesso = sucesso.querySelector("span");

  function concluir(msg) {
    if (msg) textoSucesso.textContent = msg;
    sucesso.classList.remove("erro-envio");
    sucesso.hidden = false;
  }

  function falhou(msg) {
    textoSucesso.textContent = msg;
    sucesso.classList.add("erro-envio");
    sucesso.hidden = false;
  }

  // Com Formspree, o botão principal envia direto, sem abrir o e-mail
  if (FORMSPREE_ID) {
    btnEnviar.lastChild.textContent = " Enviar mensagem";
    const nota = form.querySelector(".form-note");
    if (nota) nota.textContent = "Respondo o quanto antes no e-mail informado. Prefere algo mais rápido? Use o WhatsApp.";
  }

  async function enviarFormspree(assunto) {
    const original = btnEnviar.innerHTML;
    btnEnviar.disabled = true;
    btnEnviar.textContent = "Enviando...";
    const dados = new FormData(form);
    dados.append("_subject", assunto);
    dados.append("_replyto", campos.email.value.trim());
    try {
      const resp = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: dados
      });
      if (!resp.ok) throw new Error(resp.status);
      form.reset();
      contador.textContent = `0 / ${campos.mensagem.maxLength}`;
      concluir("Mensagem enviada! Obrigado pelo contato, respondo em breve.");
    } catch {
      falhou("Não foi possível enviar agora. Tente de novo ou fale comigo pelo WhatsApp.");
    } finally {
      btnEnviar.disabled = false;
      btnEnviar.innerHTML = original;
    }
  }

  // Limpa o erro enquanto a pessoa digita
  [campos.nome, campos.email, campos.mensagem].forEach(c => {
    c.addEventListener("input", () => mostrarErro(c, ""));
  });

  // Contador de caracteres
  campos.mensagem.addEventListener("input", () => {
    contador.textContent = `${campos.mensagem.value.length} / ${campos.mensagem.maxLength}`;
  });

  // Enviar por e-mail
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!validar()) return;
    const assunto = campos.tipo.value
      ? `Orçamento: ${campos.tipo.value} — ${campos.nome.value.trim()}`
      : `Contato pelo site DevRise — ${campos.nome.value.trim()}`;
    if (FORMSPREE_ID) {
      enviarFormspree(assunto);
      return;
    }
    window.location.href =
      `mailto:${EMAIL_DESTINO}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(montarTexto())}`;
    concluir("Pronto! Seu aplicativo de e-mail foi aberto com a mensagem. É só conferir e enviar por lá.");
  });

  // Enviar pelo WhatsApp
  document.getElementById("btn-whats").addEventListener("click", () => {
    if (!validar()) return;
    const texto = `Olá! Vim pelo site DevRise.\n\n${montarTexto()}`;
    window.open(`https://wa.me/${WHATS_DESTINO}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
    concluir("Pronto! O WhatsApp foi aberto com a sua mensagem. É só enviar por lá.");
  });
}
