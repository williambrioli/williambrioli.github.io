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
    <p><strong>William Brioli</strong> é <em>Psicanalista</em>, <em>Bacharel em Psicologia (EBWU – EUA)</em>, <em>Master Trainer</em> e <em>Consultor Empresarial</em>. Há <strong>22 anos</strong> ajuda adultos, casais, líderes e equipes a compreenderem emoções, fortalecerem vínculos e encontrarem equilíbrio entre vida e trabalho.</p>
    <p>Atende <strong>presencialmente em Ilha Solteira (SP)</strong> e <strong>online para todo o Brasil</strong>. Seu método integra psicanálise clássica com ferramentas modernas (TCC, PNL, Neurociências, CNV e Hipnose Ericksoniana), unindo profundidade emocional e resultados práticos.</p>
    <p>Atua em: psicoterapia individual, terapia de casal, desenvolvimento emocional, carreira &amp; liderança e <strong>programas corporativos de consultoria e palestras em desenvolvimento humano e saúde mental para empresas e equipes.</strong></p>
    <p class="author-card__quote">“Minha missão é te ajudar a ressignificar histórias, organizar pensamentos e construir um caminho mais leve, consciente e possível.”</p>
    <p class="author-crp" data-crp hidden></p>
    <div class="author-card__actions">
      <a class="btn btn-sm" href="/agendaonline.html">Agendar atendimento</a>
      <a class="btn btn-outline btn-sm" href="/#sobre">Conhecer meu trabalho</a>
    </div>
  </div>
</div>
`;

document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("authorBio");

  if (el) el.innerHTML = authorBioHTML;
});
