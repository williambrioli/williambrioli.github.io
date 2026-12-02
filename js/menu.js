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
//  • Capas ilustradas automáticas para artigos sem imagem própria
//  • Botão "Agendar" do final dos artigos leva para a agenda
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

  // ---------- Botões de agendamento ----------
  // Todo pedido de agendamento vai para a página da agenda
  // (lá a pessoa escolhe presencial ou online).
  function initBookingButtons() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("#btnAgendarAtendimento");
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      window.location.href = "/agendaonline.html";
    }, true);
  }

  // ---------- Capas automáticas do blog ----------
  // Artigos que usam a foto padrão ganham uma capa ilustrada própria,
  // nas cores do site, gerada a partir do tema do título.
  // Se o posts.json tiver uma imagem própria, ela é usada no lugar.
  const GENERIC_COVER = /capa-padrao\.jpg/i;
  const isGenericCover = (src) => !src || GENERIC_COVER.test(src);

  function norm(t) {
    return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  function rng(seed) {
    let a = seed || 1;
    return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }

  const THEMES = [
    { key: "jung", label: "Psicologia analítica", re: /jung|arquetip|sombra/, bg: "#1D3B53", fg: "#F2C230", soft: "#9FB8CC" },
    { key: "personalidade", label: "Personalidade", re: /transtorno de personalidade|borderline|histeria|psicose/, bg: "#263238", fg: "#F2C230", soft: "#90A4AE" },
    { key: "casal", label: "Relacionamentos", re: /casal|amor|parceiro|marido|vinculo|relac|fetiche|solidao|pertencimento/, bg: "#3E2C46", fg: "#F2C230", soft: "#C9B3D1" },
    { key: "trabalho", label: "Trabalho e liderança", re: /lideran|empresa|trabalho|nr-1|gerencial|startup|corporativ|janeiro branco|setembro amarelo|burnout|scatman|comunicacao nao violenta/, bg: "#E6EEEA", fg: "#1F5C5D", soft: "#9DB8B0", light: true },
    { key: "financeiro", label: "Vida financeira", re: /financ|dinheiro|orcamento|despesas/, bg: "#EFE7D3", fg: "#0E3335", soft: "#C9B98F", light: true },
    { key: "ansiedade", label: "Ansiedade", re: /ansiedade|panico|controlar|pior cenario|julgad|mindfulness|atencao plena|estresse/, bg: "#1F5C5D", fg: "#F2C230", soft: "#8FC1B9" },
    { key: "sentido", label: "Emoções e sentido", re: /depress|tristeza|melancolia|luto|trauma|chorar|morte|sentido|frankl|proposito|emoc|sentimos/, bg: "#34402B", fg: "#F2C230", soft: "#B7C49A" },
    { key: "psicanalise", label: "Psicanálise", re: /psicanal|narcis|inconsciente|silencio|freud|chave abre/, bg: "#0E3335", fg: "#F2C230", soft: "#7FA6A3" },
    { key: "terapia", label: "Psicoterapia", re: /terapia|psicoterapia|sessao|terapeuta|tcc|sigilo|hipnose|act/, bg: "#F3F6F4", fg: "#1F5C5D", soft: "#A9C3BD", light: true },
    { key: "desenvolvimento", label: "Desenvolvimento humano", re: /.*/, bg: "#163F40", fg: "#F2C230", soft: "#86AFA9" }
  ];

  function themeFor(title) {
    const t = norm(title);
    return THEMES.find(th => th.re.test(t));
  }

  function motif(th, r) {
    const W = 1200, H = 630, cx = 840 + r() * 120, cy = 315 + (r() - 0.5) * 60;
    const fg = th.fg, soft = th.soft;
    let g = "";
    switch (th.key) {
      case "psicanalise": { // portas em arco, uma dentro da outra
        for (let i = 0; i < 6; i++) {
          const w = 380 - i * 58, h = 470 - i * 64, x = cx - w / 2, y = H - 40 - h;
          g += `<path d="M${x} ${H - 40}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${H - 40}" fill="none" stroke="${i % 2 ? soft : fg}" stroke-width="${i ? 3 : 5}" opacity="${1 - i * 0.12}"/>`;
        }
        g += `<circle cx="${cx}" cy="${H - 150 - r() * 80}" r="9" fill="${fg}"/>`;
        break;
      }
      case "jung": { // mandala com lua (sombra e luz)
        const R = 220;
        for (let i = 1; i <= 4; i++) g += `<circle cx="${cx}" cy="${cy}" r="${R * i / 4}" fill="none" stroke="${soft}" stroke-width="2" opacity="${0.35 + i * 0.12}"/>`;
        const n = 8 + Math.floor(r() * 3) * 4;
        for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n; g += `<line x1="${cx + Math.cos(a) * R * 0.25}" y1="${cy + Math.sin(a) * R * 0.25}" x2="${cx + Math.cos(a) * R}" y2="${cy + Math.sin(a) * R}" stroke="${soft}" stroke-width="1.5" opacity=".6"/>`; }
        g += `<path d="M${cx} ${cy - R * 0.5}A${R * 0.5} ${R * 0.5} 0 1 0 ${cx} ${cy + R * 0.5}A${R * 0.32} ${R * 0.5} 0 1 1 ${cx} ${cy - R * 0.5}Z" fill="${fg}"/>`;
        break;
      }
      case "casal": { // dois círculos que se cruzam
        const R = 170 + r() * 30, d = 95 + r() * 40;
        g += `<circle cx="${cx - d}" cy="${cy}" r="${R}" fill="none" stroke="${fg}" stroke-width="5"/>`;
        g += `<circle cx="${cx + d}" cy="${cy}" r="${R}" fill="none" stroke="${soft}" stroke-width="5"/>`;
        g += `<circle cx="${cx}" cy="${cy}" r="10" fill="${fg}"/>`;
        break;
      }
      case "ansiedade": { // ondas
        const n = 9, amp = 18 + r() * 26;
        for (let i = 0; i < n; i++) {
          const y = 120 + i * 48, a = amp * (0.4 + Math.abs(Math.sin(i * 0.8 + r())));
          let d = `M ${560} ${y}`;
          for (let x = 560; x <= 1200; x += 40) d += ` Q ${x + 20} ${y + (((x / 40) % 2) ? a : -a)} ${x + 40} ${y}`;
          g += `<path d="${d}" fill="none" stroke="${i === 4 ? fg : soft}" stroke-width="${i === 4 ? 5 : 2.5}" opacity="${i === 4 ? 1 : 0.6}"/>`;
        }
        break;
      }
      case "sentido": { // horizonte com sol
        const y = 420 + r() * 40;
        g += `<line x1="560" y1="${y}" x2="1200" y2="${y}" stroke="${soft}" stroke-width="2"/>`;
        g += `<path d="M${cx - 130} ${y}A130 130 0 0 1 ${cx + 130} ${y}Z" fill="${fg}"/>`;
        for (let i = 1; i <= 3; i++) g += `<path d="M${cx - 130 - i * 50} ${y}A${130 + i * 50} ${130 + i * 50} 0 0 1 ${cx + 130 + i * 50} ${y}" fill="none" stroke="${soft}" stroke-width="2" opacity="${0.8 - i * 0.18}"/>`;
        for (let i = 0; i < 4; i++) g += `<line x1="${620 + r() * 520}" y1="${y + 40 + i * 30}" x2="${700 + r() * 480}" y2="${y + 40 + i * 30}" stroke="${soft}" stroke-width="2" opacity=".4"/>`;
        break;
      }
      case "personalidade": { // mosaico de arcos
        const s = 110, x0 = 600, y0 = 95;
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
          const x = x0 + i * s, y = y0 + j * s, rot = Math.floor(r() * 4) * 90, hi = r() < 0.18;
          g += `<g transform="rotate(${rot} ${x + s / 2} ${y + s / 2})"><path d="M${x} ${y + s}A${s} ${s} 0 0 1 ${x + s} ${y}" fill="none" stroke="${hi ? fg : soft}" stroke-width="${hi ? 5 : 2.5}"/></g>`;
        }
        break;
      }
      case "trabalho": { // degraus
        const n = 5, bw = 92;
        for (let i = 0; i < n; i++) {
          const h = 70 + i * 62 + r() * 20;
          g += `<rect x="${640 + i * (bw + 16)}" y="${H - 80 - h}" width="${bw}" height="${h}" rx="10" fill="${i === n - 1 ? fg : soft}" opacity="${i === n - 1 ? 1 : 0.55 + i * 0.08}"/>`;
        }
        g += `<circle cx="${640 + (n - 1) * (bw + 16) + bw / 2}" cy="${H - 80 - (70 + (n - 1) * 62) - 70}" r="22" fill="none" stroke="${fg}" stroke-width="5"/>`;
        break;
      }
      case "financeiro": { // moedas empilhadas
        for (let c = 0; c < 4; c++) {
          const n = 3 + c * 2 + Math.floor(r() * 2), x = 680 + c * 120;
          for (let i = 0; i < n; i++) g += `<ellipse cx="${x}" cy="${H - 90 - i * 26}" rx="48" ry="14" fill="${c === 3 && i === n - 1 ? fg : th.bg}" stroke="${c === 3 ? fg : soft}" stroke-width="3"/>`;
        }
        break;
      }
      case "terapia": { // duas poltronas em arco, frente a frente
        const y = H - 110, gap = 170 + r() * 40;
        [[cx - gap, fg], [cx + gap, soft]].forEach(([x, col]) => {
          g += `<path d="M${x - 95} ${y}V${y - 150}A95 95 0 0 1 ${x + 95} ${y - 150}V${y}" fill="none" stroke="${col}" stroke-width="6"/>`;
          g += `<line x1="${x - 120}" y1="${y}" x2="${x + 120}" y2="${y}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`;
        });
        g += `<circle cx="${cx}" cy="${y - 120}" r="9" fill="${fg}"/><circle cx="${cx - 34}" cy="${y - 120}" r="6" fill="${soft}"/><circle cx="${cx + 34}" cy="${y - 120}" r="6" fill="${soft}"/>`;
        break;
      }
      default: { // espiral de crescimento
        let d = `M ${cx} ${cy}`, R = 6, a = r() * Math.PI;
        for (let i = 0; i < 90; i++) { a += 0.22; R *= 1.045; d += ` L ${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R}`; }
        g += `<path d="${d}" fill="none" stroke="${fg}" stroke-width="4" stroke-linecap="round"/>`;
        g += `<circle cx="${cx}" cy="${cy}" r="230" fill="none" stroke="${soft}" stroke-width="2" opacity=".5"/>`;
      }
    }
    return g;
  }


  // Desenhos extras: além do desenho do tema, cada artigo sorteia (pelo título) um destes,
  // para as capas não ficarem todas iguais.
  const EXTRAS = {
    montanhas(th, r) {
      let g = "";
      for (let l = 0; l < 3; l++) {
        const base = 560 - l * 50, n = 4 + l;
        let d = `M 560 ${base}`;
        for (let i = 0; i <= n; i++) { const x = 560 + (i + 0.5) * 640 / (n + 0.5); d += ` L ${x} ${base - 110 - r() * 150 + l * 20} L ${Math.min(1200, x + 640 / (n + 0.5) / 2)} ${base}`; }
        d += ` L 1200 ${base} L 1200 630 L 560 630 Z`;
        g += `<path d="${d}" fill="${l === 2 ? th.fg : th.soft}" opacity="${l === 2 ? 0.55 : 0.2 + l * 0.15}"/>`;
      }
      g += `<circle cx="${900 + r() * 200}" cy="${110 + r() * 60}" r="34" fill="${th.fg}"/>`;
      return g;
    },
    constelacao(th, r) {
      const pts = [];
      for (let i = 0; i < 9; i++) pts.push([620 + r() * 520, 90 + r() * 400]);
      let g = "";
      for (let i = 1; i < pts.length; i++) g += `<line x1="${pts[i - 1][0]}" y1="${pts[i - 1][1]}" x2="${pts[i][0]}" y2="${pts[i][1]}" stroke="${th.soft}" stroke-width="2" opacity=".6"/>`;
      pts.forEach((q, i) => { g += `<circle cx="${q[0]}" cy="${q[1]}" r="${i % 4 === 0 ? 12 : 6}" fill="${i % 4 === 0 ? th.fg : th.soft}"/>`; });
      for (let i = 0; i < 30; i++) g += `<circle cx="${560 + r() * 640}" cy="${r() * 420}" r="2" fill="${th.soft}" opacity=".5"/>`;
      return g;
    },
    ramos(th, r) {
      let g = `<path d="M 900 600 C 860 450 960 330 ${880 + r() * 80} 110" fill="none" stroke="${th.soft}" stroke-width="5"/>`;
      for (let i = 0; i < 9; i++) {
        const t = i / 9, y = 560 - t * 440, x = 895 + Math.sin(t * 5) * 38, side = i % 2 ? 1 : -1, ang = side * (35 + r() * 25);
        g += `<ellipse cx="${x + side * 52}" cy="${y}" rx="${58 - t * 20}" ry="${20 - t * 6}" transform="rotate(${ang} ${x + side * 52} ${y})" fill="${i % 4 === 0 ? th.fg : th.soft}" opacity="${i % 4 === 0 ? 1 : 0.7}"/>`;
      }
      return g;
    },
    janelas(th, r) {
      let g = "";
      const acesa = Math.floor(r() * 6);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
        const x = 640 + i * 170, y = 120 + j * 230, w = 120, h = 180;
        g += `<path d="M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z" fill="${i * 2 + j === acesa ? th.fg : "none"}" stroke="${i * 2 + j === acesa ? th.fg : th.soft}" stroke-width="3" opacity="${i * 2 + j === acesa ? 1 : 0.7}"/>`;
      }
      return g;
    },
    ponte(th, r) {
      const y = 400 + r() * 40;
      let g = `<line x1="560" y1="${y}" x2="1200" y2="${y}" stroke="${th.soft}" stroke-width="4"/>`;
      for (let i = 0; i < 4; i++) {
        const x = 580 + i * 150;
        g += `<path d="M${x} ${y}A75 ${70 + r() * 40} 0 0 1 ${x + 150} ${y}" fill="none" stroke="${i === 2 ? th.fg : th.soft}" stroke-width="${i === 2 ? 6 : 3}"/>`;
      }
      g += `<circle cx="${760 + r() * 300}" cy="${y - 12}" r="9" fill="${th.fg}"/>`;
      return g;
    },
    pontos(th, r) {
      let g = "";
      const cx = 880 + r() * 120, cy = 300 + r() * 80;
      for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++) {
        const x = 590 + i * 52, y = 70 + j * 52, d = Math.hypot(x - cx, y - cy), rad = Math.max(2, 20 - d / 22);
        g += `<circle cx="${x}" cy="${y}" r="${rad.toFixed(1)}" fill="${d < 90 ? th.fg : th.soft}" opacity="${d < 90 ? 1 : 0.55}"/>`;
      }
      return g;
    },
    ondas(th, r) {
      let g = "";
      const cx = 850 + r() * 150, cy = 280 + r() * 100;
      for (let i = 1; i <= 7; i++) g += `<circle cx="${cx}" cy="${cy}" r="${i * 48}" fill="none" stroke="${i === 1 ? th.fg : th.soft}" stroke-width="${i === 1 ? 6 : 2.5}" opacity="${1 - i * 0.1}"/>`;
      g += `<circle cx="${cx}" cy="${cy}" r="12" fill="${th.fg}"/>`;
      return g;
    },
    fios(th, r) {
      let g = "";
      const fx = 1010 + r() * 60, fy = 260 + r() * 100;
      for (let i = 0; i < 11; i++) {
        const y0 = 60 + i * 50;
        g += `<path d="M 580 ${y0} C 780 ${y0 + (r() - 0.5) * 160} 880 ${fy + (r() - 0.5) * 80} ${fx} ${fy}" fill="none" stroke="${i === 5 ? th.fg : th.soft}" stroke-width="${i === 5 ? 5 : 2}" opacity="${i === 5 ? 1 : 0.5}"/>`;
      }
      g += `<circle cx="${fx}" cy="${fy}" r="16" fill="${th.fg}"/>`;
      return g;
    }
  };
  const EXTRAS_ORDEM = ["montanhas", "constelacao", "ramos", "janelas", "ponte", "pontos", "ondas", "fios"];

  function motifVariado(th, r, title) {
    const h = hashStr("v:" + (title || "x"));
    const i = h % 12;               // 3 em 12: o desenho do tema; o resto: um dos extras
    if (i < 3) return motif(th, r);
    return EXTRAS[EXTRAS_ORDEM[((h >>> 4) + i) % EXTRAS_ORDEM.length]](th, r);
  }

  function coverSVG(title) {
    const th = themeFor(title);
    const r = rng(hashStr(title || "x"));
    const ink = th.light ? "#0E3335" : "#FFFFFF";
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">` +
      `<rect width="1200" height="630" fill="${th.bg}"/>` +
      `<circle cx="${980 + r() * 160}" cy="${60 + r() * 80}" r="${260 + r() * 80}" fill="${th.soft}" opacity="${th.light ? 0.18 : 0.08}"/>` +
      motifVariado(th, r, title) +
      `<rect x="72" y="456" width="44" height="52" rx="22" ry="22" fill="none" stroke="${th.fg}" stroke-width="3"/>` +
      `<text x="72" y="560" font-family="Georgia, 'Times New Roman', serif" font-size="46" fill="${ink}">${th.label}</text>` +
      `<text x="72" y="596" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="${ink}" opacity=".65">William Pavan Brioli · Psicólogo · CRP 06/239913</text>` +
      `</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function coverFor(post) {
    if (!post) return "";
    return isGenericCover(post.cover) ? coverSVG(post.title) : post.cover;
  }

  function initArticleCover() {
    const img = document.getElementById("articleCover");
    if (!img) return;
    const fix = () => {
      const src = img.getAttribute("src") || "";
      if (!src || src.startsWith("data:") || !isGenericCover(src)) return;
      let title = "";
      try { title = (typeof ARTICLE !== "undefined" && ARTICLE.title) || ""; } catch (e) {}
      title = title || (document.getElementById("articleTitle")?.textContent || "");
      img.src = coverSVG(title.trim());
    };
    new MutationObserver(fix).observe(img, { attributes: true, attributeFilter: ["src"] });
    fix();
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
          const img = card.querySelector("img");
          if (post && img && isGenericCover(post.cover) && !img.src.startsWith("data:")) {
            img.src = coverSVG(post.title);
            img.alt = "";
            img.classList.add("is-auto-cover");
          }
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
        <img src="${escapeHtml(coverFor(p))}" alt="" loading="lazy">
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

  // ---------- Favicon (ícone da aba) ----------
  // Páginas que não declaram ícone (como os artigos) recebem o logo Ψ.
  // O "?v=3" obriga o navegador a trocar o ícone antigo guardado na memória.
  function initFavicon() {
    if (document.querySelector('link[rel~="icon"]')) return;
    const add = (rel, href, sizes) => {
      const l = document.createElement("link");
      l.rel = rel; l.href = href;
      if (sizes) { l.sizes = sizes; l.type = "image/png"; }
      document.head.appendChild(l);
    };
    add("icon", "/img/favicon/favicon-32.png?v=3", "32x32");
    add("icon", "/img/favicon/favicon-16.png?v=3", "16x16");
    add("apple-touch-icon", "/img/favicon/apple-touch-icon.png?v=3");
  }

  function safe(fn) {
    try { const r = fn(); if (r && r.catch) r.catch(err => console.warn("[ui]", err)); }
    catch (err) { console.warn("[ui]", err); }
  }

  function start() {
    safe(initFavicon);
    safe(initHeaderScroll);
    safe(initMenuExtras);
    safe(initReadingProgress);
    safe(initPostsGrid);
    safe(initLatestPosts);
    safe(initSwipe);
    safe(initBookingButtons);
    safe(initArticleCover);
    if (window.__menuCarregado) window.__menuCarregado.then(() => safe(initHeaderScroll));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
