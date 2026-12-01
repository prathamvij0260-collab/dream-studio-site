(() => {
  'use strict';
  const base = new URL('.', document.currentScript.src);
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('business-card-collection.css', base).href;
  document.head.append(stylesheet);

  const finishes = [
    ['card-finish-14pt-standard.webp', '14 pt Regular', 'Standard', 'Classic cardstock for everyday networking and professional introductions.', 'White and gold Elite Builders regular 14 point business cards'],
    ['card-finish-16pt-matte.webp', '16 pt Matte Laminated', 'Premium', 'A refined, low-sheen finish with a substantial feel.', 'Dark green Mehra Realty matte laminated business cards'],
    ['card-finish-16pt-gloss.webp', '16 pt Gloss Laminated', 'Premium', 'A polished, high-shine finish that brings artwork and colour to life.', 'Black and gold gloss laminated business card design example'],
    ['card-finish-22pt-foil.webp', '22 pt Foil', 'Luxury', 'Thicker stock with reflective metallic foil accents.', 'Black Aurora Interiors foil business cards with gold details'],
    ['card-finish-32-44pt-foil.webp', '32 / 44 pt Foil', 'Ultra-premium', 'Extra-thick statement cards with metallic foil detailing.', 'Four premium gold and silver foil business card design examples']
  ];
  const viewer = document.querySelector('#product-viewer');
  const gallery = document.querySelector('#viewer-gallery');
  if (!viewer || !gallery) return;
  let collection = null;

  function render() {
    if (viewer.dataset.product !== 'business-cards') {
      collection?.remove();
      collection = null;
      return;
    }
    if (!collection) {
      collection = document.createElement('section');
      collection.className = 'dsp-card-collection';
      collection.setAttribute('aria-labelledby', 'dsp-card-finish-heading');
      collection.innerHTML = '<header class="dsp-card-header"><p class="kicker">Stocks &amp; finishes</p><h3 id="dsp-card-finish-heading">Choose your business card.</h3><p>Explore five options, from classic cardstock to premium foil. Images are design examples.</p></header><div class="dsp-card-grid"></div><h3 class="dsp-inspiration-heading">More design inspiration</h3>';
      const grid = collection.querySelector('.dsp-card-grid');
      finishes.forEach(([src, title, label, description, alt], i) => {
        const figure = document.createElement('figure');
        figure.className = 'dsp-card-item' + (i === 4 ? ' dsp-card-feature' : '');
        const image = document.createElement('img');
        image.alt = alt;
        image.width = 1536;
        image.height = 1024;
        image.loading = 'lazy';
        image.decoding = 'async';
        image.src = new URL(src, base).href;
        image.addEventListener('error', () => { figure.remove(); });
        const caption = document.createElement('figcaption');
        caption.innerHTML = `<span>${label}</span><h4>${title}</h4><p>${description}</p>`;
        figure.append(image, caption);
        grid.append(figure);
      });
      gallery.before(collection);
    }
    const heading = document.querySelector('#viewer-heading');
    const description = document.querySelector('#viewer-description');
    const specs = document.querySelector('#viewer-specs');
    if (heading) heading.textContent = 'Find the right stock and finish for your brand.';
    if (description) description.textContent = 'From everyday 14 pt cards to matte and gloss laminated stock and statement-making foil finishes, explore business cards that match the impression you want to leave.';
    if (specs) specs.innerHTML = ['14 pt standard', '16 pt matte / gloss laminated', '22 pt foil', '32 / 44 pt foil'].map((s, i) => `<div class="spec-card"><span>0${i + 1}</span><strong>${s}</strong></div>`).join('');
  }
  // The existing showcase builds its content dynamically. Run after its updates.
  new MutationObserver(render).observe(viewer, {attributes: true, attributeFilter: ['data-product']});
  new MutationObserver(render).observe(gallery, {childList: true});
  render();
})();
