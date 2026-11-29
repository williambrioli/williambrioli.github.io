// =============================
// /js/menu.js – versão completa e estável
//
// Cabeçalho geral:
// Este arquivo é responsável por:
//
// 1. Procurar o arquivo menu.html em vários caminhos possíveis.
// 2. Carregar esse menu automaticamente dentro de um <header>.
// 3. Controlar toda a lógica do menu no site:
//    • Menu desktop que aparece ao rolar a página.
//    • Menu mobile que abre com o botão hamburger.
//    • Fecha quando clica fora, quando clica em links, etc.
// Tudo isso é feito com funções assíncronas e eventos do DOM.
// =============================


// -------------------------------------------------------------
// BLOCO: Função que tenta carregar menu.html de vários caminhos
// -------------------------------------------------------------
async function fetchAny(paths) {

  // Percorre cada caminho recebido na lista "paths".
  for (const p of paths) {
    try {
      // Tenta fazer o fetch (buscar) do arquivo menu.html no caminho p.
      // cache: "no-store" evita o navegador guardar uma versão antiga.
      const res = await fetch(p, { cache: "no-store" });

      // Se a resposta for OK (HTTP 200), então retornamos o resultado.
      if (res.ok) return { res, path: p };

    } catch (e) {
      // Se der erro, apenas mostra no console.
      console.warn("Falha tentando:", p);
    }
  }

  // Se nenhum caminho funcionou, devolvemos null.
  return null;
}


// -------------------------------------------------------------
// BLOCO: Função que carrega o menu no site
// -------------------------------------------------------------
async function carregarMenu() {

  // Evita carregar o menu duas vezes (várias páginas chamam carregarMenu
  // e o próprio arquivo também chama). Assim os cliques não "brigam".
  if (window.__menuCarregado) return window.__menuCarregado;
  window.__menuCarregado = carregarMenuAgora();
  return window.__menuCarregado;
}

async function carregarMenuAgora() {

  console.log("[menu] iniciando carregamento…");

  // Procura um <header> que tenha o atributo data-menu.
  let header = document.querySelector('header[data-menu]');

  // Se não existir, criamos um novo <header> e colocamos no topo do body.
  if (!header) {
    header = document.createElement('header');
    header.setAttribute('data-menu', '1');
    document.body.prepend(header); // adiciona no início da página
  }

  // Lista de caminhos possíveis onde menu.html pode estar.
  const paths = [
    "/menu.html",
    "menu.html",
    "../menu.html",
    "../../menu.html"
  ];

  // Tentamos carregar o menu em qualquer um dos caminhos acima.
  const found = await fetchAny(paths);

  // Se não achar o menu, mostramos erro e paramos.
  if (!found) {
    console.error("[menu] menu.html não encontrado.");
    return;
  }

  console.log("[menu] encontrado em:", found.path);

  // Lemos o conteúdo HTML do arquivo menu.html.
  const html = await found.res.text();

  // Colocamos o HTML dentro do header.
  header.innerHTML = html;

  // Agora que o HTML já está na página, iniciamos a lógica do menu.
  inicializarMenu();
}


// =============================
// BLOCO: Função que controla o menu (desktop + mobile)
// =============================
function inicializarMenu() {

  console.log("[menu] inicializarMenu() executado");

  // Pegamos o menu principal e o botão hamburger.
  const topMenu = document.getElementById("topMenu");
  const hamburger = document.getElementById("hamburger");

  // Se qualquer um não existir, não conseguimos iniciar o menu.
  if (!topMenu || !hamburger) {
    console.error("[menu] elementos não encontrados no DOM.");
    return;
  }


  // ---------------------------------------------------------
  // BLOCO: MENU DESKTOP – aparece quando o usuário rola a página
  // ---------------------------------------------------------
  window.addEventListener("scroll", () => {

    // Pega a posição vertical rolada.
    const y = window.scrollY;

    // Se rolou mais de 100px e o menu NÃO está aberto,
    // adiciona a classe "visible".
    if (y > 100 && !topMenu.classList.contains("open")) {
      topMenu.classList.add("visible");

    // Se voltou para o topo (<= 100px) e o menu não está aberto,
    // remove a classe visible.
    } else if (y <= 100 && !topMenu.classList.contains("open")) {
      topMenu.classList.remove("visible");
    }
  });


  // ---------------------------------------------------------
  // BLOCO: MENU MOBILE – abre e fecha com o botão hamburger
  // ---------------------------------------------------------
  hamburger.addEventListener("click", (e) => {

    e.stopPropagation(); // impede que o clique "suba" para o documento

    // Verifica se o menu está aberto
    const isOpen = topMenu.classList.contains("open");

    // Se NÃO está aberto → abrimos
    if (!isOpen) {
      topMenu.classList.add("open");
      topMenu.classList.add("visible"); // garante que apareça
      hamburger.setAttribute("aria-expanded", "true");
      hamburger.setAttribute("aria-label", "Fechar menu");

    // Se está aberto → fechamos
    } else {
      topMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");

      // Só remove visible se estiver no topo da página
      if (window.scrollY <= 100) {
        topMenu.classList.remove("visible");
      }
    }
  });


  // ---------------------------------------------------------
  // BLOCO: Fecha o menu quando o usuário clica fora dele
  // ---------------------------------------------------------
  document.addEventListener("click", (e) => {

    // Se o menu está aberto…
    if (topMenu.classList.contains("open")) {

      // …e o clique NÃO foi no menu e nem no hamburger:
      if (!topMenu.contains(e.target) && !hamburger.contains(e.target)) {

        // então fechamos o menu.
        topMenu.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      }
    }
  });


  // ---------------------------------------------------------
  // BLOCO: Fecha o menu quando o usuário clica em qualquer link
  // ---------------------------------------------------------
  topMenu.querySelectorAll("a").forEach((a) => {

    a.addEventListener("click", () => {

      // Se o menu está aberto e clicou num link, fechamos.
      if (topMenu.classList.contains("open")) {
        topMenu.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  });

}


// =============================
// BLOCO: Inicia tudo quando a página carregar
// =============================
document.addEventListener("DOMContentLoaded", carregarMenu);



// =============================================================
// MELHORIAS VISUAIS E DE NAVEGAÇÃO (versão 2027)
// -------------------------------------------------------------
// Este bloco só melhora a experiência. Ele não muda links,
// nomes de arquivos nem o posts.json. Se algo der erro aqui,
// o resto do site continua funcionando normalmente.
//  • Cabeçalho ganha sombra ao rolar a página
//  • Menu do celular fecha com a tecla Esc e ao clicar em links
//  • Mostra o CRP (quando preenchido em /js/site-data.js)
//  • Barra de progresso de leitura nos artigos
//  • Cards de artigos clicáveis por inteiro (e com link correto
//    também dentro das páginas de artigo)
//  • Blog mostra 12 artigos por vez, com "Carregar mais"
//  • Página inicial mostra os 3 artigos mais recentes
//  • Carrosséis aceitam deslizar o dedo no celular
// =============================================================
(function () {
  "use strict";

  const isArticle = () => !!document.getElementById("articleContent");

  // ---------- Lista de artigos (posts.json), carregada uma vez ----------
  let postsPromise = null;
  function getPosts() {
    if (!postsPromise) {
      postsPromise = (window.SEARCH_DATA && typeof window.SEARCH_DATA.load === "function"
        ? window.SEARCH_DATA.load()
        : fetch("/posts/posts.json", { cache: "no-store" }).then(r => r.json())
      ).then(list => Array.isArray(list) ? list.slice() : [])
       .catch(() => []);
    }
    return postsPromise;
  }

  const postUrl = (post) => {
    const h = (post && post.html) || "";
    return /^https?:/.test(h) ? h : "/" + h.replace(/^\/+/, "");
  };

  const byDateDesc = (a, b) => new Date(b.date) - new Date(a.date);

  function formatDate(iso) {
    const d = new Date((iso || "") + "T00:00:00");
    if (isNaN(d)) return "";
    return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // ---------- Cabeçalho ao rolar ----------
  function initHeaderScroll() {
    const update = () => {
      const header = document.querySelector("header[data-menu]");
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  // ---------- Menu: tecla Esc e rótulo do botão ----------
  function initMenuExtras() {
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const topMenu = document.getElementById("topMenu");
      const hamburger = document.getElementById("hamburger");
      if (topMenu && topMenu.classList.contains("open")) {
        topMenu.classList.remove("open");
        if (hamburger) {
          hamburger.setAttribute("aria-expanded", "false");
          hamburger.setAttribute("aria-label", "Abrir menu");
          hamburger.focus();
        }
      }
    });
    // Mantém o rótulo do botão correto quando o menu fecha
    const obs = new MutationObserver(() => {
      const h = document.getElementById("hamburger");
      if (h && h.getAttribute("aria-expanded") === "false") h.setAttribute("aria-label", "Abrir menu");
    });
    obs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["aria-expanded"] });
  }

  // ---------- CRP ----------
  function fillCRP() {
    const crp = window.SITE_DATA && window.SITE_DATA.contact && window.SITE_DATA.contact.crp;
    if (!crp) return;
    document.querySelectorAll("[data-crp]").forEach(el => {
      el.textContent = crp;
      el.hidden = false;
    });
  }

  // ---------- Barra de progresso de leitura ----------
  function initReadingProgress() {
    if (!isArticle()) return;
    document.body.classList.add("is-article");
    const bar = document.createElement("div");
    bar.className = "reading-progress";
    bar.setAttribute("aria-hidden", "true");
    bar.innerHTML = "<span></span>";
    document.body.appendChild(bar);
    const fill = bar.firstChild;
    const target = document.querySelector(".article .post-card") || document.getElementById("articleContent");
    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      fill.style.transform = "scaleX(" + p + ")";
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  // ---------- Grade de artigos (blog e final dos artigos) ----------
  function initPostsGrid() {
    const grid = document.getElementById("postsGrid");
    if (!grid) return;

    const FIRST = 14;         // blog: quantos artigos aparecem de início
    const PAGE = 12;          // blog: quantos a mais a cada clique
    const IN_ARTICLE = 6;     // dentro de um artigo: quantos sugerir
    let shown = FIRST;
    let moreWrap = null;

    // Clique em qualquer parte do card abre o artigo (link sempre a partir da raiz)
    grid.addEventListener("click", async (e) => {
      const card = e.target.closest(".post-card");
      if (!card || !grid.contains(card)) return;
      const title = (card.querySelector("h3")?.textContent || "").trim();
      const posts = await getPosts();
      const post = posts.find(p => (p.title || "").trim() === title);
      if (!post || !post.html) return;
      e.stopPropagation();
      e.preventDefault();
      const url = postUrl(post);
      if (e.ctrlKey || e.metaKey) window.open(url, "_blank");
      else window.location.href = url;
    }, true);

    function apply() {
      const cards = Array.from(grid.querySelectorAll(":scope > .post-card"));
      if (!cards.length) return;

      cards.forEach(card => {
        const btn = card.querySelector(".btn");
        if (btn) btn.setAttribute("aria-label", "Ler: " + (card.querySelector("h3")?.textContent || "artigo"));
      });

      // Corrige a data exibida nos cards (evita mostrar um dia a menos por causa do fuso horário)
      getPosts().then(posts => {
        cards.forEach(card => {
          const t = (card.querySelector("h3")?.textContent || "").trim();
          const post = posts.find(p => (p.title || "").trim() === t);
          const meta = card.querySelector(".post-meta");
          if (post && meta && post.date) {
            const d = formatDate(post.date);
            if (d) meta.textContent = d + (post.author ? " • por " + post.author : "");
          }
        });
      });

      if (isArticle()) {
        // Esconde o próprio artigo da lista e mostra só alguns
        let current = "";
        try { current = (typeof ARTICLE !== "undefined" && ARTICLE.title ? ARTICLE.title : "").trim(); } catch (e) {}
        let count = 0;
        cards.forEach(card => {
          const t = (card.querySelector("h3")?.textContent || "").trim();
          const show = t !== current && count < IN_ARTICLE;
          if (show) count++;
          card.hidden = !show;
        });
        const h2 = grid.parentElement && grid.parentElement.querySelector("h2");
        if (h2 && !h2.dataset.enhanced) { h2.textContent = "Continue lendo"; h2.dataset.enhanced = "1"; }
        if (!moreWrap) {
          moreWrap = document.createElement("div");
          moreWrap.className = "posts-more";
          moreWrap.innerHTML = '<a class="btn btn-outline" href="/blog.html">Ver todos os artigos</a>';
          grid.insertAdjacentElement("afterend", moreWrap);
        }
        return;
      }

      // Página do blog: mostra aos poucos
      cards.forEach((card, i) => { card.hidden = i >= shown; });
      if (!moreWrap) {
        moreWrap = document.createElement("div");
        moreWrap.className = "posts-more";
        moreWrap.innerHTML = '<button type="button" class="btn btn-outline">Carregar mais artigos</button>';
        grid.insertAdjacentElement("afterend", moreWrap);
        moreWrap.querySelector("button").addEventListener("click", () => {
          shown += PAGE;
          apply();
        });
      }
      const restantes = cards.length - shown;
      moreWrap.hidden = restantes <= 0;
      if (restantes > 0) {
        moreWrap.querySelector("button").textContent =
          "Carregar mais artigos (" + restantes + ")";
      }
    }

    let scheduled = false;
    new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => { scheduled = false; apply(); });
    }).observe(grid, { childList: true });
    apply();
  }

  // ---------- Página inicial: 3 artigos mais recentes ----------
  async function initLatestPosts() {
    const box = document.getElementById("latestPosts");
    if (!box) return;
    const posts = (await getPosts()).sort(byDateDesc).slice(0, 3);
    if (!posts.length) return;
    box.innerHTML = posts.map(p => `
      <a class="latest-card" href="${escapeHtml(postUrl(p))}">
        ${p.cover ? `<img src="${escapeHtml(p.cover)}" alt="" loading="lazy">` : ""}
        <div class="latest-card__body">
          <time datetime="${escapeHtml(p.date)}">${formatDate(p.date)}</time>
          <h3>${escapeHtml(p.title)}</h3>
          <span class="latest-card__more">Ler artigo</span>
        </div>
      </a>`).join("");
  }

  // ---------- Deslizar o dedo nos carrosséis ----------
  function initSwipe() {
    const sets = [
      ["#testimonials", ".tc-prev", ".tc-next"],
      ["#consultorioCarousel", ".cc-prev", ".cc-next"],
      ["#palestrasCarousel", ".pc-prev", ".pc-next"]
    ];
    sets.forEach(([sel, prevSel, nextSel]) => {
      const root = document.querySelector(sel);
      if (!root) return;
      let x0 = null, y0 = null;
      root.addEventListener("touchstart", (e) => {
        x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
      }, { passive: true });
      root.addEventListener("touchend", (e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        const dy = e.changedTouches[0].clientY - y0;
        x0 = null;
        if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
        const btn = root.querySelector(dx < 0 ? nextSel : prevSel);
        if (btn) btn.click();
      }, { passive: true });
    });
  }

  function safe(fn) {
    try { const r = fn(); if (r && r.catch) r.catch(err => console.warn("[ui]", err)); }
    catch (err) { console.warn("[ui]", err); }
  }

  function start() {
    safe(initHeaderScroll);
    safe(initMenuExtras);
    safe(initReadingProgress);
    safe(initPostsGrid);
    safe(initLatestPosts);
    safe(initSwipe);
    // O rodapé e o quadro do autor são montados por outros scripts:
    // preenchemos o CRP depois que eles terminam.
    setTimeout(() => safe(fillCRP), 0);
    window.addEventListener("load", () => safe(fillCRP));
    if (window.__menuCarregado) window.__menuCarregado.then(() => safe(initHeaderScroll));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
