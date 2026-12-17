/* ============================================
   /js/footer-inject.js (VERSÃO SEGURO-FALHA)

   Cabeçalho geral:
   Este arquivo cria e coloca automaticamente no site
   a seção "CONTATO" do rodapé. Ele faz isso lendo
   informações salvas no objeto window.SITE_DATA.
   
   Ele usa MUITAS proteções (try/catch) para evitar
   que qualquer erro que aconteça aqui QUEBRE o resto
   da página. Por isso é chamado de "versão seguro-falha".
   
   Em resumo:
   - Espera o site carregar
   - Procura a DIV do rodapé
   - Monta o HTML do contato com dados fornecidos
   - Se algum dado faltar, usa valores padrão
   - Reativa o botão de WhatsApp de forma segura
   ============================================ */

(function () {  // ← Início de uma função que se executa sozinha
  try {

    // --- BLOCO: GARANTE QUE O DOM ESTÁ PRONTO ---
    // Aqui verificamos se o documento ainda está carregando.
    // Se estiver, esperamos o evento "DOMContentLoaded".
    // Se já carregou, chamamos init() direto.
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }

    // --- BLOCO: FUNÇÃO PRINCIPAL QUE MONTA O RODAPÉ ---
    function init() {
      try {

        // Pegamos a configuração do site de maneira segura.
        // Se window.SITE_DATA não existir, usamos um objeto vazio.
        const SITE = window.SITE_DATA || {};

        // Pegamos SITE.contact (dados da área de contato).
        // Se não existir, vira null.
        const cfg = SITE.contact || null;

        // Pegamos o container onde o rodapé será injetado.
        const container = document.getElementById("footerContainer");
        if (!container) {
          // Se o container não existir, avisamos e saímos.
          console.warn("footer-inject.js: footerContainer não encontrado.");
          return;
        }

        // --- BLOCO: CRIA VALORES SEGUROS PARA O HTML ---

        // Nome da pessoa (escapado para evitar problemas no HTML)
        const name = cfg && cfg.name ? escapeHtml(cfg.name) : "Nome";

        // Título profissional
        const title = cfg && cfg.title ? cfg.title : ""; // texto de apresentação (aceita HTML simples)

        // Horário de atendimento (aqui é HTML permitido)
        const hoursHTML = cfg && cfg.hoursHTML ? cfg.hoursHTML : "Horário indisponível";

        // Link clicável do telefone
        const phoneHref = cfg && cfg.phoneHref ? cfg.phoneHref : "#";

        // Número exibido dentro do site
        const phoneDisplay = cfg && cfg.phoneDisplay ? escapeHtml(cfg.phoneDisplay) : "";

        // Texto do botão "Enviar mensagem"
        const contactButtonText =
          cfg && cfg.contactButtonText ? escapeHtml(cfg.contactButtonText) : "Enviar mensagem";

        // Chave da mensagem do WhatsApp (generic, blog, artigo…)
        const contactButtonWA =
          cfg && cfg.contactButtonWA ? cfg.contactButtonWA : "generic";

         
        // Se o telefone não tiver texto para exibir,
        // simplesmente não mostramos o bloco <li>.
        const phoneBlock = phoneDisplay
          ? `<li><strong>Telefone:</strong> <a href="${phoneHref}" id="phoneLink">${phoneDisplay}</a></li>`
          : "";

        // --- BLOCO: MONTA O HTML DO RODAPÉ ---
        // Aqui escrevemos dentro do container todo o bloco do card de contato.
        // Ano atual (para o copyright)
        const year = new Date().getFullYear();

        // Links do rodapé (mesmos destinos do menu)
        const links = [
          ["/#hero", "Início"],
          ["/#sobre", "Sobre mim"],
          ["/#comoteajudo", "Como te ajudo?"],
          ["/#abordagem", "Abordagem"],
          ["/#duvidas", "Dúvidas?"],
          ["/#palestras", "Palestras"],
          ["/#como-chegar", "Como chegar"],
          ["/#contato", "Contato"],
          ["/blog.html", "Blog"],
        ];

        container.innerHTML = `
          <div class="footer-card">
            <div class="footer-grid">

              <div class="footer-brand">
                <a class="brand" href="/" aria-label="${name} — página inicial">
                  <span class="brand-mark" aria-hidden="true"><img src="/img/logo/logo-psi.svg" alt="" width="44" height="44"></span>
                  <span class="brand-text">
                    <strong>${name}</strong>
                    <small>Psicólogo · CRP 06/239913</small>
                  </span>
                </a>
                <p class="footer-title">${title}</p>
              </div>

              <div class="footer-col">
                <h2>Contato</h2>
                <ul class="contact-list">
                  <li><strong>Horário de Atendimento:</strong> ${hoursHTML}</li>
                  ${phoneBlock}
                  <li><strong>Atendimento:</strong> Presencial em Ilha Solteira (SP) e online para todo o Brasil e exterior</li>
                </ul>
                <p>
                  <a class="btn"
                     id="btnContact"
                     href="${phoneHref}"
                     data-wa-msg="${escapeHtmlAttr(contactButtonWA)}">
                     ${contactButtonText}
                  </a>
                </p>
                <p class="footer-social" style="display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:14px"><a href="https://www.instagram.com/williambrioli/" style="color:#fff;text-decoration:underline;display:inline-flex;align-items:center;gap:7px" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8"/></svg>Instagram</a></p>
              </div>

              <div class="footer-col">
                <h3>Navegação</h3>
                <ul class="footer-links">
                  ${links.map(l => `<li><a href="${l[0]}">${l[1]}</a></li>`).join("")}
                </ul>
              </div>

            </div>

            <div class="footer-bottom">
              <p>© ${year} William Pavan Brioli · Psicólogo · CRP 06/239913. Todos os direitos reservados.</p>
              <p>Este site não oferece atendimento de emergência. Em crise, ligue <strong>188</strong> (CVV) ou <strong>192</strong> (SAMU).</p>
            </div>
          </div>
        `;

       // --- BLOCO: REATIVAR O BOTÃO DO WHATSAPP ---
// Pegamos o botão pelo ID.
const btn = document.getElementById("btnContact");

// Se existir, adicionamos o evento de clique.
if (btn) {
  btn.addEventListener("click", (e) => {
    e.preventDefault(); // ← impede que o navegador vá direto para o link

    // Verifica se a função openWA existe.
    if (typeof openWA === "function") {
      try {
        // Tenta abrir o WhatsApp com a chave configurada.
        openWA(contactButtonWA || "rodapegeneric");
      } catch (err) {
        // Se openWA falhar, loga o erro e abre o link direto como fallback.
        console.warn("openWA falhou:", err);
        window.location.href = phoneHref;
      }
    } else {
      // Se openWA não existir, cai no link direto.
      window.location.href = phoneHref;
    }
  });
}

} catch (innerErr) {
  // Se algum erro ocorrer dentro de init(),
  // mostramos no console, mas sem quebrar a página.
  console.error("footer-inject.js (init) erro:", innerErr);
}

}


    // --- BLOCO: FUNÇÃO QUE ESCAPA TEXTO PARA HTML ---
    // Isso impede que alguém quebre o HTML usando caracteres especiais.
    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    // --- BLOCO: ESCAPA TEXTO PARA ATRIBUTOS HTML ---
    // Mesmo objetivo da função acima, mas inclui a crase (`).
    function escapeHtmlAttr(str) {
      return escapeHtml(str).replace(/`/g, "&#96;");
    }

  } catch (err) {
    // --- BLOCO: ERRO CRÍTICO GLOBAL ---
    // Se acontecer algum erro completamente inesperado,
    // mostramos no console, mas nunca paramos o funcionamento do site.
    console.error("footer-inject.js erro crítico:", err);
  }
})(); // ← fim da função autoexecutada
