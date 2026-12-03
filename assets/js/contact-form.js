/**
 * MakerToolHub – Anfrageformular für Betriebe (Web3Forms)
 */
window.MTH = window.MTH || {};

MTH.contactForm = (function() {
  'use strict';

  function init() {
    const form = document.getElementById('inquiry-form');
    const status = document.getElementById('inquiry-status');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      form.querySelectorAll('.field-error').forEach((el) => { el.textContent = ''; });
      form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
      if (status) {
        status.className = 'form-status';
        status.innerHTML = '';
      }

      const hp = form.querySelector('#hp');
      if (hp && hp.value.trim() !== '') {
        if (status) {
          status.className = 'form-status is-error';
          status.innerHTML = '<strong>Fehler:</strong> Bot erkannt.';
        }
        return;
      }

      let isValid = true;
      let firstError = null;

      const requiredFields = ['company', 'contact', 'email', 'industry', 'goals', 'privacy'];

      requiredFields.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;

        const fieldValid = el.type === 'checkbox' ? el.checked : el.value.trim() !== '';

        if (!fieldValid) {
          isValid = false;
          el.setAttribute('aria-invalid', 'true');
          const errorEl = el.closest('.field')?.querySelector('.field-error');
          if (errorEl) errorEl.textContent = 'Dieses Feld ist erforderlich.';
          if (!firstError) firstError = el;
        } else if (el.type === 'email') {
          const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRx.test(el.value.trim())) {
            isValid = false;
            el.setAttribute('aria-invalid', 'true');
            const errorEl = el.closest('.field')?.querySelector('.field-error');
            if (errorEl) errorEl.textContent = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
            if (!firstError) firstError = el;
          }
        }
      });

      if (!isValid) {
        if (status) {
          status.className = 'form-status is-error';
          status.innerHTML = '<strong>Bitte prüfen Sie Ihre Eingaben.</strong><br>Einige Pflichtfelder sind noch nicht korrekt ausgefüllt.';
        }
        if (firstError) firstError.focus();
        return;
      }

      const accessKey = (form.getAttribute('data-access-key') || '').trim();
      if (!accessKey || accessKey === 'HIER_DEINEN_ACCESS_KEY_EINFUEGEN') {
        if (status) {
          status.className = 'form-status is-warning';
          status.innerHTML = '<strong>Hinweis:</strong> Es ist noch kein Web3Forms Access Key im Formular hinterlegt.';
        }
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.textContent : 'Anfrage absenden';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Wird gesendet...';
      }

      const payload = {
        access_key: accessKey,
        subject: `Neue MakerToolHub Anfrage: ${(document.getElementById('company')?.value || '').trim()}`,
        from_name: (document.getElementById('contact')?.value || '').trim(),
        email: (document.getElementById('email')?.value || '').trim(),
        unternehmen: (document.getElementById('company')?.value || '').trim(),
        ansprechpartner: (document.getElementById('contact')?.value || '').trim(),
        website: (document.getElementById('website')?.value || '').trim(),
        branche: (document.getElementById('industry')?.value || '').trim(),
        paket: (document.getElementById('package')?.value || '').trim(),
        anforderungen: (document.getElementById('goals')?.value || '').trim()
      };

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok && result.success) {
          if (status) {
            status.className = 'form-status is-success';
            status.innerHTML = '<strong>Vielen Dank!</strong> Ihre Anfrage wurde erfolgreich an uns gesendet.';
          }
          form.reset();
        } else {
          if (status) {
            status.className = 'form-status is-error';
            status.innerHTML = `<strong>Fehler beim Senden:</strong> ${result.message || 'Bitte versuchen Sie es später erneut.'}`;
          }
        }
      } catch (_) {
        if (status) {
          status.className = 'form-status is-error';
          status.innerHTML = '<strong>Netzwerkfehler:</strong> Die Anfrage konnte nicht gesendet werden.';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    });
  }

  return { init };
})();
