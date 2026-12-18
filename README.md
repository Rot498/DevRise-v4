# DevRise — Portfólio e serviços de desenvolvimento

Site pessoal de **Robert Oliveira**, desenvolvedor full stack em São Paulo e estudante de Análise e Desenvolvimento de Sistemas no Centro Universitário Senac.
Reúne os serviços oferecidos como freelancer (sites, sistemas, dashboards e apps) e o portfólio de projetos.

![Prévia do site](img/og-image.jpg)

## Páginas

| Página | Conteúdo |
| --- | --- |
| `index.html` | Hero, serviços, projetos em destaque, processo de trabalho, tecnologias, FAQ |
| `sobre.html` | Apresentação, stack por área, soft skills, trajetória e certificados |
| `projetos.html` | Portfólio com filtro por categoria e modal de detalhes |
| `contato.html` | Formulário com validação (Formspree, e-mail ou WhatsApp) |
| `projeto-lenda-da-mata.html` | Estudo de caso do jogo Lenda da Mata |
| `404.html` | Página de erro personalizada |

## Tecnologias

- HTML5 semântico e acessível (landmarks, `aria-*`, `<dialog>` nativo, link "pular para o conteúdo")
- CSS3 com variáveis, Grid, Flexbox e `clamp()` — responsivo do celular ao desktop
- JavaScript puro (sem frameworks): menu mobile, filtro com URL, modal, validação de formulário, animações com `IntersectionObserver` e partículas em `<canvas>`
- Imagens em WebP com `srcset`, `loading="lazy"` e dimensões declaradas
- Ícones SVG embutidos só com os que são usados ([Font Awesome Free](https://fontawesome.com), licença CC BY 4.0)

## Qualidade

- Lighthouse: 99–100 em Performance, 100 em Acessibilidade, Boas práticas e SEO
- Sem erros no `html-validate`
- Respeita `prefers-reduced-motion` (animações desligadas para quem prefere)

## Estrutura

```
Devrise/
├── index.html, sobre.html, projetos.html, contato.html, 404.html
├── projeto-lenda-da-mata.html
├── css/
│   ├── global.css      # variáveis, navbar, botões, rodapé (todas as páginas)
│   ├── style.css       # página inicial
│   ├── sobre.css
│   ├── projetos.css
│   ├── case.css        # páginas de estudo de caso
│   └── contato.css
├── js/
│   ├── main.js         # menu, reveal, contadores, partículas (todas as páginas)
│   ├── projetos.js     # filtro + modal
│   └── contato.js      # validação e envio
└── img/
```

## Como rodar

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

## Configurações rápidas

- **Formulário enviando direto (Formspree):** crie um formulário grátis em formspree.io e cole o código no topo de `js/contato.js`, em `FORMSPREE_ID`. Vazio = abre o e-mail do visitante.
- **Currículo:** coloque `curriculo.pdf` na pasta do site e, em `sobre.html`, apague a palavra `hidden` do botão "Baixar currículo".

## Como adicionar um projeto

Em `projetos.html`, copie um bloco `<article class="card">`, troque título, texto e tecnologias.
Se o projeto tiver repositório ou site no ar, preencha `data-repo` e `data-demo` — os botões aparecem sozinhos no modal.
Para um estudo de caso, copie `projeto-lenda-da-mata.html`, troque o conteúdo e aponte `data-case` do card para a nova página.

---

📧 devrise777@gmail.com · [GitHub](https://github.com/Rot498) · [LinkedIn](https://www.linkedin.com/in/robert-oliveira-a7389532a/)
