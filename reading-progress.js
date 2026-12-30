(() => {
  'use strict';

  const progress = document.querySelector('[data-reading-progress]');
  const fill = progress?.querySelector('span');
  if (!progress || !fill) return;

  let frameRequested = false;

  const update = () => {
    const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 1;
    fill.style.transform = 'scaleY(' + ratio + ')';
    progress.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
    frameRequested = false;
  };

  const requestUpdate = () => {
    if (frameRequested) return;
    window.requestAnimationFrame(update);
    frameRequested = true;
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  window.addEventListener('load', requestUpdate);
  document.addEventListener('load', requestUpdate, true);
  update();

  const viewer = document.getElementById('viewer');
  const stage = document.getElementById('image-view');
  const close = document.getElementById('close');
  if (viewer && stage && close) {
    for (const button of document.querySelectorAll('.image')) {
      button.addEventListener('click', () => {
        const img = button.querySelector('img');
        if (!img) return;
        stage.replaceChildren(img.cloneNode());
        viewer.showModal();
      });
    }
    close.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  }
})();
