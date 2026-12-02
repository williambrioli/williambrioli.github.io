// Quadro "Sobre o autor" no final de cada artigo.
const authorBioHTML = `
<div class="author-card">
  <div class="author-card__photo" role="img" aria-label="William Pavan Brioli, psicólogo, em Ilha Solteira (SP)"></div>
  <div class="author-card__body">
    <h2>Sobre o autor</h2>
    <p>Sou psicólogo clínico e atendo adultos e casais, presencial em Ilha Solteira (SP) e online para todo o Brasil e exterior; também atuo com atendimento a empresas e palestras.</p>
    <p>Formação: Bacharel em Psicologia — EBWU (Miami, EUA); Pós-graduação em Terapia Cognitivo-Comportamental (TCC); Pós-graduação em Neurociência, Comunicação e Desenvolvimento Humano. São 22 anos de atuação profissional.</p>
    <p>Minha orientação é <strong>psicanalítica</strong>, e trabalho com a <strong>psicologia analítica de Carl Gustav Jung</strong> e com a <strong>Terapia Cognitivo-Comportamental</strong>. Acredito em uma escuta sem pressa e sem julgamentos, que respeita a história e o tempo de cada pessoa.</p>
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
