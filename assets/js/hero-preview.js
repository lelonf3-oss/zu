/**
 * MakerToolHub – Hero Preview (Inline Widget)
 */
window.MTH = window.MTH || {};

MTH.heroPreview = (function() {
  'use strict';

  function init() {
    const mount = document.getElementById('hero-widget-mount');
    if (!mount) return;

    // FIX 2: Fallback-Text (z.B. "Benötigt JavaScript") restlos entfernen und überschreiben
    const fallback = mount.querySelector('.mount-fallback');
    if (fallback) {
      fallback.hidden = true;
      fallback.style.display = 'none';
    }

    try {
      // Container vor dem Rendern leeren, um doppelte Widgets zu verhindern
      mount.innerHTML = '';
      
      // Widget initialisieren
      const widget = new MTH.Widget({
        mountElement: mount,
        isInline: true,
        industry: 'garden'
      });
    } catch (error) {
      console.error('Fehler beim Laden der Hero-Vorschau:', error);
      // Nur falls das Widget wirklich crasht, zeigen wir den Fallback wieder an
      if (fallback) {
        fallback.hidden = false;
        fallback.style.display = 'block';
        fallback.textContent = 'Vorschau konnte nicht geladen werden.';
      }
    }
  }

  return { init };
})();
