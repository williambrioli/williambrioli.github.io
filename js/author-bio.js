/* ============================================
   /js/author-bio.js

   Coloca o quadro "Sobre o autor" no final de cada artigo,
   dentro da <div id="authorBio"></div>.
   O visual está em /css/article-page.css (.author-card).
   ============================================ */

const authorBioHTML = `
<div class="author-card">
  <div class="author-card__photo" role="img" aria-label="Foto de William Brioli"></div>
  <div class="author-card__body">
    <h2>Sobre o autor</h2>
    <p><strong>William Brioli</strong> é <span data-prof-title>psicoterapeuta</span> de orientação psicanalítica e junguiana. Há <strong>22 anos</strong> trabalha com desenvolvimento humano e hoje acompanha adultos e casais na clínica, além de levar palestras e consultorias a empresas.</p>
    <p>Atende <strong>presencialmente em Ilha Solteira (SP)</strong> e <strong>online para todo o Brasil</strong>. A base do trabalho é a psicanálise e a psicologia analítica de Carl Gustav Jung, com recursos da Terapia Cognitivo-Comportamental quando fazem sentido.</p>
    <p class="author-card__quote">“Minha missão é ajudar você a compreender suas histórias, elaborar seus desafios e construir um caminho mais leve e consciente.”</p>
    <p class="author-crp" data-crp hidden></p>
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
