// Configuração do WhatsApp (e do e-mail, se não houver WhatsApp) para os botões do site.
(function () {
  const CONFIG = {
    whatsappNumber: "5518988092571",
    phoneDisplay: "(18) 98809-2571",
    email: "williambrioli.psi@gmail.com",
    messages: {"generic":"Olá, William Brioli! Encontrei seu site e preciso conversar com você sobre...","rodapegeneric":"Olá, William Brioli! Encontrei seu site e preciso conversar com você sobre...","duvidageneric":"Olá, William Brioli! Encontrei seu site e tenho uma dúvida sobre...","palestras":"Olá, William Brioli! Vi que você faz palestras e quero falar sobre isso.","fmt_individual":"Olá, William Brioli! Quero falar sobre Psicoterapia individual.","fmt_breve":"Olá, William Brioli! Quero falar sobre Terapia breve.","fmt_casal":"Olá, William Brioli! Quero falar sobre Terapia de casal.","fmt_sessao_unica":"Olá, William Brioli! Quero falar sobre Sessão única.","fmt_grupo":"Olá, William Brioli! Quero falar sobre Atendimento em grupo.","fmt_orientacao_carreira":"Olá, William Brioli! Quero falar sobre Orientação profissional e de carreira.","emp_lideranca":"Olá, William Brioli! Quero falar sobre Liderança e postura gerencial para a minha empresa.","emp_lideranca_pratica":"Olá, William Brioli! Quero falar sobre Desenvolvimento de líderes para a minha empresa.","emp_acompanhamento":"Olá, William Brioli! Quero falar sobre Acompanhamento de gestores para a minha empresa.","emp_equipes":"Olá, William Brioli! Quero falar sobre Alinhamento de equipes para a minha empresa.","emp_saude_emocional":"Olá, William Brioli! Quero falar sobre Saúde emocional no trabalho para a minha empresa.","emp_riscos_psicossociais":"Olá, William Brioli! Quero falar sobre Riscos psicossociais (NR-1) para a minha empresa.","emp_carreira_empresas":"Olá, William Brioli! Quero falar sobre Orientação e transição de carreira para a minha empresa.","emp_comunicacao":"Olá, William Brioli! Quero falar sobre Comunicação e relações no trabalho para a minha empresa.","emp_outro1":"Olá, William Brioli! Quero falar sobre Saúde Mental no Trabalho para a minha empresa.","emp_outro2":"Olá, William Brioli! Quero falar sobre Plantão Psicológico Corporativo Online para a minha empresa.","emp_outro3":"Olá, William Brioli! Quero falar sobre Prevenção do Estresse e Burnout para a minha empresa.","emp_outro4":"Olá, William Brioli! Quero falar sobre Riscos Psicossociais no Trabalho (NR-1) para a minha empresa.","emp_outro5":"Olá, William Brioli! Quero falar sobre Comunicação e Relações no Trabalho para a minha empresa.","emp_outro6":"Olá, William Brioli! Quero falar sobre Orientação e Transição de Carreira para a minha empresa."}
  };
  window.WA_CONFIG = CONFIG;

  function mensagem(key) {
    const msgs = CONFIG.messages || {};
    return (key && msgs[key]) ? msgs[key] : (msgs.generic || "Olá! Encontrei seu site e gostaria de conversar.");
  }

  function buildWaLink(key) {
    const texto = mensagem(key);
    if (CONFIG.whatsappNumber) {
      return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(texto);
    }
    if (CONFIG.email) {
      return "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Contato pelo site") + "&body=" + encodeURIComponent(texto);
    }
    return "#";
  }

  window.waLink = function (key) { return buildWaLink(key); };
  window.openWA = function (key) {
    const url = buildWaLink(key);
    if (url === "#") return;
    if (url.indexOf("mailto:") === 0) { window.location.href = url; return; }
    window.open(url, "_blank", "noopener");
  };
})();

// Botões que podem abrir a agenda (data-agenda) ou o contato (data-btn).
function handleCTA(btn) {
  const agenda = btn.dataset.agenda;
  const key = btn.dataset.btn;
  if (agenda) { window.location.href = agenda; return; }
  openWA(key);
}
