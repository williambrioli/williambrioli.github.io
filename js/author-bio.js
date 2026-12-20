// Quadro "Sobre o autor" no final de cada artigo.
const authorBioHTML = `
<div class="author-card">
  <div class="author-card__photo" role="img" aria-label="William Pavan Brioli, psicólogo, em Ilha Solteira (SP)"></div>
  <div class="author-card__body">
    <h2>Sobre o autor</h2>
    <p>Sou psicólogo clínico e atendo adultos e casais, presencial em Ilha Solteira (SP) e online para todo o Brasil e exterior; também atuo com atendimento a empresas e palestras.</p>
    <p>Formação: Bacharel em Psicologia; Pós-graduação em Terapia Cognitivo-Comportamental (TCC); Pós-graduação em Neurociência, Comunicação e Desenvolvimento Humano. São 22 anos de atuação profissional.</p>
    <p>Minha atuação integra a <strong>orientação psicanalítica</strong>, <strong>Terapia Cognitivo-Comportamental (TCC)</strong> e  <strong>Abordagem Integrativa</strong>, considerando as particularidades, as necessidades e a história de cada pessoa. Acredito em uma escuta cuidadosa, sem pressa e sem julgamentos, que respeita o tempo de cada indivíduo e busca promover autoconhecimento, compreensão emocional e desenvolvimento pessoal.</p>
    <p class="author-crp">William Pavan Brioli · Psicólogo · CRP 06/239913</p>
    <div class="author-card__actions">
      <a class="btn btn-sm" href="/agendaonline.html">Agendar consulta</a>
      <a class="btn btn-outline btn-sm" href="/#sobre">Conhecer meu trabalho</a>
    </div>
  </div>
</div>
`;

document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("authorBio");
  if (el) el.innerHTML = authorBioHTML;
});
