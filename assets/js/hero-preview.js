/**
 * MakerToolHub – Hero Preview (Inline Widget)
 */
window.MTH = window.MTH || {};

MTH.heroPreview = (function() {
  'use strict';

  function init() {
    const mount = document.getElementById('hero-widget-mount');
    if (!mount) return;

    // Hide fallback text
    const fallback = mount.querySelector('.mount-fallback');
    if (fallback) fallback.hidden = true;

    const widget = new MTH.Widget({
      mountElement: mount,
      isInline: true,
      industry: 'garden'
    });
  }

  return { init };
})();
