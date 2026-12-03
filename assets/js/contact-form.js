/**
 * MakerToolHub – Anfrageformular für Betriebe
 */
window.MTH = window.MTH || {};

MTH.contactForm = (function() {
  'use strict';

  function init() {
    const form = document.getElementById('inquiry-form');
    const status = document.getElementById('inquiry-status');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Reset errors
      form.querySelectorAll('.field-error').forEach(el => el.textContent = '');
      form.querySelectorAll('[aria-invalid="true"]').forEach(el => el.removeAttribute('aria-invalid'));
      status.className = 'form-status';
      status.innerHTML = '';

      // Honeypot check
      const hp = form.querySelector('#f-hp');
      if (hp && hp.value) {
        status.className = 'form-status is-error';
        status.innerHTML = '<strong>Fehler:</strong> Bot erkannt.';
        return;
      }

      let isValid = true;
      let firstError = null;

      // Validate required fields
      const requiredFields = ['f-company', 'f-name', 'f-email', 'f-industry', 'f-privacy'];
      
      requiredFields.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        
        let isFieldValid = true;
        if (el.type === 'checkbox') {
          isFieldValid = el.checked;
        } else {
          isFieldValid = el.value.trim() !== '';
        }

        if (!isFieldValid) {
          isValid = false;
          el.setAttribute('aria-invalid', 'true');
          const errorEl = el.closest('.field').querySelector('.field-error');
          if (errorEl) errorEl.textContent = 'Dieses Feld ist erforderlich.';
          if (!firstError) firstError = el;
        } else if (el.type === 'email') {
          const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRx.test(el.value)) {
            isValid = false;
            el.setAttribute('aria-invalid', 'true');
            const errorEl = el.closest('.field').querySelector('.field-error');
            if (errorEl) errorEl.textContent = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
            if (!firstError) firstError = el;
          }
        }
      });

      if (!isValid) {
        status.className = 'form-status is-error';
        status.innerHTML = '<strong>Bitte prüfen Sie Ihre Eingaben.</strong><br>Einige Pflichtfelder sind noch nicht korrekt ausgefüllt.';
        if (firstError) firstError.focus();
        return;
      }

      // FIX 3: Professionelle Meldung bei erfolgreicher Validierung (ohne Fake-Erfolg)
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Wird gesendet...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        
        // Neutrale Info-Meldung anstelle des alten "Demo-Modus" Textes
        status.className = 'form-status is-info';
        status.innerHTML = '<strong>Hinweis zur Übermittlung:</strong> Das Formular ist in dieser Vorschau noch nicht mit einem E-Mail-System verbunden. Es wurden daher keine Daten an einen Server gesendet. Wir bitten um Ihr Verständnis.';
        
        form.reset();
      }, 800); // Kurze Lade-Simulation für bessere UX
    });
  }

  return { init };
})();
