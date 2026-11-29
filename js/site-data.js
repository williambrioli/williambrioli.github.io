/**
 * /js/site-data.js
 *
 * Cabeçalho geral:
 * Este arquivo cria um objeto global `window.SITE_DATA` que guarda informações
 * do site como contato e textos dos botões. É usado pelo front-end para mostrar
 * nomes, horários, textos dos botões e outros textos fixos que aparecem no site.
 *
 * Explicação como para criança:
 * "Aqui nós guardamos os textos e dados do site dentro de uma caixinha (SITE_DATA)
 *  para outras partes do site pegarem e mostrarem para as pessoas."
 */

window.SITE_DATA = { // Cria um objeto global chamado SITE_DATA no objeto window (acessível em qualquer lugar do site).
  contact: { // Inicio do bloco "contact": guarda dados de contato (nome, título, telefone, horário, textos do botão).
    name: "William Brioli", // O nome que será exibido no site (por exemplo no cabeçalho ou seção de contato).
    title: "<span data-prof-title>Psicoterapeuta</span> de orientação psicanalítica e junguiana. Atendimento para adultos e casais, presencial em Ilha Solteira (SP) e online. Palestras e consultorias em desenvolvimento humano para empresas.", // Texto de apresentação que aparece no rodapé.
    hoursHTML: "Segunda à sexta-feira — 8h00 às 22h00 (consulte agenda)", // Texto com o horário de atendimento; pode conter HTML se necessário.
    phoneDisplay: "", // Texto para exibir o telefone (visível para o usuário). Está vazio aqui — preencha se quiser mostrar o número.
    phoneHref: "", // Valor para usar em links (ex: "tel:+5511999999999"). Está vazio — preencha para tornar o telefone clicável.
    contactButtonText: "Enviar mensagem", // Texto do botão principal de contato (o que o usuário verá).
    // ===================== REGISTRO PROFISSIONAL (CRP) =====================
    // QUANDO SAIR SEU REGISTRO: apague as duas barras (//) do começo da linha "crp"
    // e coloque o seu número. O site muda sozinho:
    //   • "Psicoterapeuta" vira "Psicólogo" na sua apresentação;
    //   • aparece "William Pavan Brioli · Psicólogo · CRP ..." no topo, em "Sobre mim",
    //     no rodapé e no quadro do autor de todos os artigos;
    //   • o logo Ψ passa a aparecer no cabeçalho e no rodapé.
    // crp: "CRP 06/000000",
    fullName: "William Pavan Brioli",      // nome completo que acompanha o CRP
    titleWithCRP: "Psicólogo",             // título usado depois que o CRP for preenchido
    contactButtonWA: "generic" // Configuração relacionada ao botão WhatsApp (ex.: tipo de botão). Aqui está como "generic".
  }, // Fim do bloco "contact"

  // 🔘 NOVO BLOCO: textos de botões do site
  buttons: { // Inicio do bloco "buttons": guarda todos os textos usados em botões do site, centralizando alterações.
    articleCTA: "Agendar consulta",            // botão no final do artigo — CTA (call to action) que convida o leitor a agendar.
    modalCTA: "Agendar consulta",              // botão dentro do modal — texto exibido no botão do modal.
    readMore: "Ler artigo completo",              // texto do botão "ler mais" nos cards da home/blog.
    closeModal: "Fechar",                          // texto do botão para fechar modais.
    psicoterapiaindividual: "Agendar consulta",        // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Como te ajudo.
    psicoterapiabreve: "Agendar consulta",       // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Como te ajudo.
    sessaounica: "Agendar consulta",        // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Como te ajudo.
    terapiadecasal: "Agendar consulta",        // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Como te ajudo.
    terapiaparaempreendedores: "Agendar consulta",        // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Como te ajudo.
    orientacaoetransicaodecarreira: "Agendar consulta",        // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Como te ajudo.
    orientacaofinanceira: "Quero saber mais",        // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Como te ajudo.
    nr1: "Falar com o Consultor",        // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Como te ajudo.
    planosaude: "Agendar consulta",        // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Dúvidas.
    horariofuncionamento: "Agendar consulta",        // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Dúvidas.
    precisoterapia: "Agendar consulta",        // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Dúvidas.
    comofuncionaterapia: "Agendar consulta",        // 🔥 novos botões globais que alterar os boões dos ACOORDIONS Dúvidas.
    palestras: "Contratar Serviço",        // 🔥 novos botões globais que alterar os boões Palestras.
    mediadorextrajudicial: "Falar com o Consultor",       
    consultor: "Falar com o Consultor",        
    depoimentos: "Agendar consulta",
    estrategiacomercialevendas: "Falar com o Consultor",
    posturagerencial: "Falar com o Consultor",
    liderancapratica: "Falar com o Consultor",
    acompanhargestores: "Falar com o Consultor",
    alinhamentoorganizacional: "Falar com o Consultor",
    consultapresencial: "Agendar consulta"

    
    
  } // Fim do bloco "buttons"
}; // Fecha o objeto window.SITE_DATA
