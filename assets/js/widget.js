/**
 * MakerToolHub – Widget Logic (Multi-Step Request Assistant)
 */
window.MTH = window.MTH || {};

MTH.Widget = class {
  constructor(options) {
    this.mount = options.mountElement;
    this.isInline = options.isInline || false;
    this.industry = options.industry || 'garden';
    this.onClose = options.onClose || null;
    
    this.currentStep = 1;
    this.totalSteps = 5;
    
    this.data = {
      projectTypes: [],
      size: '',
      sizeSqm: '',
      extras: [],
      timeframe: '',
      wishes: '',
      zip: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      privacy: false
    };

    this.prices = {
      base: 500,
      type: 150,
      sizeMultiplier: { 'unter100': 1, '100-250': 1.5, '250-500': 2, '500-1000': 3, 'ueber1000': 4, 'unklar': 1.5 },
      extra: 50
    };

    this.renderShell();
    this.renderStep(1);
    this.attachEvents();
  }

  renderShell() {
    this.mount.innerHTML = `
      <div class="mth-widget ${this.isInline ? 'is-inline' : 'is-floating'}">
        <div class="mth-header">
          <div class="mth-avatar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          <div class="mth-header-text">
            <span class="mth-company">Muster Gartenbau</span>
            <h2 class="mth-title">Ihr Gartenprojekt</h2>
          </div>
          <button class="mth-close" aria-label="Schließen">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        
        <div class="mth-progress">
          <div class="mth-progress-meta">
            <span id="mth-step-label">Schritt 1 von 5</span>
            <span id="mth-step-pct">20%</span>
          </div>
          <div class="mth-progress-track">
            <div class="mth-progress-fill" id="mth-progress-fill" style="width: 20%"></div>
          </div>
        </div>

        <div class="mth-body" id="mth-body" tabindex="-1">
          <!-- Steps injected here -->
        </div>

        <div class="mth-footer" id="mth-footer">
          <button class="mth-btn mth-btn-secondary mth-btn-sm" id="mth-back" style="display:none">Zurück</button>
          <div class="mth-spacer"></div>
          <button class="mth-btn mth-btn-primary" id="mth-next">Weiter</button>
        </div>
      </div>
    `;

    this.widgetEl = this.mount.querySelector('.mth-widget');
    this.bodyEl = this.mount.querySelector('#mth-body');
    this.nextBtn = this.mount.querySelector('#mth-next');
    this.backBtn = this.mount.querySelector('#mth-back');
    this.closeBtn = this.mount.querySelector('.mth-close');
    this.progressFill = this.mount.querySelector('#mth-progress-fill');
    this.stepLabel = this.mount.querySelector('#mth-step-label');
    this.stepPct = this.mount.querySelector('#mth-step-pct');
  }

  attachEvents() {
    this.closeBtn.addEventListener('click', () => {
      if (this.isInline) {
        // Reset if inline
        this.currentStep = 1;
        this.renderStep(1);
        this.updateProgress();
      } else {
        this.mount.innerHTML = '';
        if (this.onClose) this.onClose();
      }
    });

    this.nextBtn.addEventListener('click', () => {
      if (this.validateStep()) {
        if (this.currentStep < this.totalSteps) {
          this.currentStep++;
          this.renderStep(this.currentStep);
          this.updateProgress();
        } else if (this.currentStep === 5) {
          this.showSummary();
        } else if (this.currentStep === 6) {
          this.submitDemo();
        }
      }
    });

    this.backBtn.addEventListener('click', () => {
      if (this.currentStep > 1) {
        if (this.currentStep === 6) {
          this.currentStep = 5;
          this.renderStep(5);
          this.updateProgress();
          this.nextBtn.textContent = 'Weiter';
          this.backBtn.style.display = 'inline-flex';
          this.mount.querySelector('.mth-footer').style.display = 'flex';
        } else {
          this.currentStep--;
          this.renderStep(this.currentStep);
          this.updateProgress();
        }
      }
    });

    // Event delegation for inputs
    this.bodyEl.addEventListener('change', (e) => {
      this.handleInput(e);
    });
    this.bodyEl.addEventListener('input', (e) => {
      this.handleInput(e);
    });
  }

  handleInput(e) {
    const target = e.target;
    const name = target.name;
    
    if (!name) return;

    if (target.type === 'checkbox') {
      if (name === 'projectTypes' || name === 'extras') {
        if (target.checked) {
          this.data[name].push(target.value);
        } else {
          this.data[name] = this.data[name].filter(v => v !== target.value);
        }
        
        // Handle "none" logic for extras
        if (name === 'extras') {
          if (target.value === 'Keine' && target.checked) {
            this.data.extras = ['Keine'];
            this.bodyEl.querySelectorAll('input[name="extras"]').forEach(cb => {
              if (cb.value !== 'Keine') cb.checked = false;
            });
          } else if (target.value !== 'Keine' && target.checked) {
            this.data.extras = this.data.extras.filter(v => v !== 'Keine');
            const noneCb = this.bodyEl.querySelector('input[name="extras"][value="Keine"]');
            if (noneCb) noneCb.checked = false;
          }
        }
      } else if (name === 'privacy') {
        this.data.privacy = target.checked;
      }
    } else if (target.type === 'radio') {
      this.data[name] = target.value;
    } else {
      this.data[name] = target.value;
    }
  }

  renderStep(step) {
    this.bodyEl.innerHTML = '';
    const div = document.createElement('div');
    div.className = 'mth-step';

    if (step === 1) {
      div.innerHTML = `
        <h3 class="mth-question">Was möchten Sie in Ihrem Garten umsetzen?</h3>
        <p class="mth-help">Mehrfachauswahl möglich</p>
        <div class="mth-options">
          ${['Gartengestaltung', 'Gartenpflege', 'Rasen anlegen', 'Pflasterarbeiten', 'Hecken schneiden', 'Terrassenbau', 'Gartenumgestaltung', 'Sonstiges'].map(opt => `
            <label class="mth-option">
              <input type="checkbox" name="projectTypes" value="${opt}" ${this.data.projectTypes.includes(opt) ? 'checked' : ''}>
              <div class="mth-option-box">
                <span class="mth-option-mark"></span>
                <span class="mth-option-text">${opt}</span>
              </div>
            </label>
          `).join('')}
        </div>
        <p class="mth-error" id="err-step1" style="display:none">Bitte wählen Sie mindestens eine Option aus.</p>
      `;
    } else if (step === 2) {
      div.innerHTML = `
        <h3 class="mth-question">Wie groß ist Ihr Garten bzw. die betroffene Fläche?</h3>
        <div class="mth-options is-single" style="margin-bottom: 16px;">
          ${[
            { val: 'unter100', label: 'Unter 100 m²' },
            { val: '100-250', label: '100–250 m²' },
            { val: '250-500', label: '250–500 m²' },
            { val: '500-1000', label: '500–1.000 m²' },
            { val: 'ueber1000', label: 'Über 1.000 m²' },
            { val: 'unklar', label: 'Ich weiß es noch nicht' }
          ].map(opt => `
            <label class="mth-option is-radio">
              <input type="radio" name="size" value="${opt.val}" ${this.data.size === opt.val ? 'checked' : ''}>
              <div class="mth-option-box">
                <span class="mth-option-mark"></span>
                <span class="mth-option-text">${opt.label}</span>
              </div>
            </label>
          `).join('')}
        </div>
        <div class="mth-field">
          <label class="mth-label" for="sizeSqm">Ungefähre Quadratmeterzahl <span class="mth-optional">(optional)</span></label>
          <input type="number" class="mth-input" id="sizeSqm" name="sizeSqm" placeholder="z.B. 150" value="${this.data.sizeSqm}">
        </div>
        <p class="mth-error" id="err-step2" style="display:none">Bitte wählen Sie eine Größenkategorie.</p>
      `;
    } else if (step === 3) {
      div.innerHTML = `
        <h3 class="mth-question">Welche zusätzlichen Leistungen benötigen Sie?</h3>
        <p class="mth-help">Mehrfachauswahl möglich</p>
        <div class="mth-options">
          ${['Materiallieferung', 'Entsorgung', 'Erdarbeiten', 'Bewässerung', 'Bepflanzung', 'Beleuchtung', 'Regelmäßige Folgepflege', 'Keine'].map(opt => `
            <label class="mth-option">
              <input type="checkbox" name="extras" value="${opt}" ${this.data.extras.includes(opt) ? 'checked' : ''}>
              <div class="mth-option-box">
                <span class="mth-option-mark"></span>
                <span class="mth-option-text">${opt === 'Keine' ? 'Keine zusätzlichen Leistungen' : opt}</span>
              </div>
            </label>
          `).join('')}
        </div>
        <p class="mth-error" id="err-step3" style="display:none">Bitte wählen Sie mindestens eine Option aus (oder "Keine").</p>
      `;
    } else if (step === 4) {
      div.innerHTML = `
        <h3 class="mth-question">Wann soll Ihr Projekt starten?</h3>
        <div class="mth-options is-single" style="margin-bottom: 16px;">
          ${[
            { val: 'sofort', label: 'So schnell wie möglich' },
            { val: '4wochen', label: 'Innerhalb der nächsten 4 Wochen' },
            { val: '1-3monate', label: 'In 1–3 Monaten' },
            { val: '3-6monate', label: 'In 3–6 Monaten' },
            { val: 'unklar', label: 'Noch nicht festgelegt' }
          ].map(opt => `
            <label class="mth-option is-radio">
              <input type="radio" name="timeframe" value="${opt.val}" ${this.data.timeframe === opt.val ? 'checked' : ''}>
              <div class="mth-option-box">
                <span class="mth-option-mark"></span>
                <span class="mth-option-text">${opt.label}</span>
              </div>
            </label>
          `).join('')}
        </div>
        <div class="mth-field-row">
          <div class="mth-field">
            <label class="mth-label" for="zip">Postleitzahl <span class="mth-optional">(optional)</span></label>
            <input type="text" class="mth-input" id="zip" name="zip" placeholder="z.B. 10115" value="${this.data.zip}">
          </div>
        </div>
        <div class="mth-field">
          <label class="mth-label" for="wishes">Weitere Wünsche <span class="mth-optional">(optional)</span></label>
          <textarea class="mth-input" id="wishes" name="wishes" placeholder="Besondere Vorstellungen, Materialwünsche...">${this.data.wishes}</textarea>
        </div>
        <p class="mth-error" id="err-step4" style="display:none">Bitte wählen Sie einen Zeitraum.</p>
      `;
    } else if (step === 5) {
      div.innerHTML = `
        <h3 class="mth-question">Ihre Kontaktdaten</h3>
        <p class="mth-help">Damit wir Ihnen ein Angebot zusenden können.</p>
        <div class="mth-field-row">
          <div class="mth-field">
            <label class="mth-label" for="firstName">Vorname *</label>
            <input type="text" class="mth-input" id="firstName" name="firstName" value="${this.data.firstName}">
          </div>
          <div class="mth-field">
            <label class="mth-label" for="lastName">Nachname *</label>
            <input type="text" class="mth-input" id="lastName" name="lastName" value="${this.data.lastName}">
          </div>
        </div>
        <div class="mth-field">
          <label class="mth-label" for="email">E-Mail-Adresse *</label>
          <input type="email" class="mth-input" id="email" name="email" value="${this.data.email}">
        </div>
        <div class="mth-field">
          <label class="mth-label" for="phone">Telefonnummer <span class="mth-optional">(optional)</span></label>
          <input type="tel" class="mth-input" id="phone" name="phone" value="${this.data.phone}">
        </div>
        <div class="mth-privacy">
          <strong>Hinweis zur Datenverarbeitung:</strong><br>
          Dies ist eine Demo. Ihre Daten werden nicht wirklich an einen Server gesendet oder gespeichert.
        </div>
        <label class="mth-consent">
          <input type="checkbox" name="privacy" ${this.data.privacy ? 'checked' : ''}>
          <span>Ich stimme der Verarbeitung meiner Daten zur Bearbeitung meiner Anfrage zu. *</span>
        </label>
        <p class="mth-error" id="err-step5" style="display:none">Bitte füllen Sie alle Pflichtfelder korrekt aus und stimmen Sie der Datenverarbeitung zu.</p>
      `;
    }

    this.bodyEl.appendChild(div);
    this.bodyEl.focus();

    // Button states
    if (step === 1) {
      this.backBtn.style.display = 'none';
      this.nextBtn.textContent = 'Weiter';
    } else {
      this.backBtn.style.display = 'inline-flex';
      this.nextBtn.textContent = 'Weiter';
    }
  }

  updateProgress() {
    const pct = Math.round((this.currentStep / this.totalSteps) * 100);
    this.progressFill.style.width = `${pct}%`;
    this.stepPct.textContent = `${pct}%`;
    if (this.currentStep <= this.totalSteps) {
      this.stepLabel.textContent = `Schritt ${this.currentStep} von ${this.totalSteps}`;
    }
  }

  validateStep() {
    const err = this.bodyEl.querySelector('.mth-error');
    if (err) err.style.display = 'none';
    
    // Clear invalid states
    this.bodyEl.querySelectorAll('[aria-invalid="true"]').forEach(el => el.removeAttribute('aria-invalid'));

    if (this.currentStep === 1) {
      if (this.data.projectTypes.length === 0) {
        if (err) { err.textContent = 'Bitte wählen Sie mindestens eine Option aus.'; err.style.display = 'block'; }
        return false;
      }
    } else if (this.currentStep === 2) {
      if (!this.data.size) {
        if (err) { err.textContent = 'Bitte wählen Sie eine Größenkategorie.'; err.style.display = 'block'; }
        return false;
      }
    } else if (this.currentStep === 3) {
      if (this.data.extras.length === 0) {
        if (err) { err.textContent = 'Bitte wählen Sie mindestens eine Option aus.'; err.style.display = 'block'; }
        return false;
      }
    } else if (this.currentStep === 4) {
      if (!this.data.timeframe) {
        if (err) { err.textContent = 'Bitte wählen Sie einen Zeitraum.'; err.style.display = 'block'; }
        return false;
      }
    } else if (this.currentStep === 5) {
      let valid = true;
      let msg = 'Bitte füllen Sie alle Pflichtfelder korrekt aus und stimmen Sie der Datenverarbeitung zu.';
      
      if (!this.data.firstName.trim()) { valid = false; this.bodyEl.querySelector('#firstName').setAttribute('aria-invalid', 'true'); }
      if (!this.data.lastName.trim()) { valid = false; this.bodyEl.querySelector('#lastName').setAttribute('aria-invalid', 'true'); }
      
      const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRx.test(this.data.email)) { valid = false; this.bodyEl.querySelector('#email').setAttribute('aria-invalid', 'true'); }
      
      if (!this.data.privacy) {
        valid = false;
        msg = 'Bitte stimmen Sie der Datenverarbeitung zu.';
      }

      if (!valid) {
        if (err) { err.textContent = msg; err.style.display = 'block'; }
        return false;
      }
    }

    return true;
  }

  calculatePrice() {
    let total = this.prices.base;
    
    // Types
    if (this.data.projectTypes.length > 0) {
      total += this.data.projectTypes.length * this.prices.type;
    }

    // Size
    const sizeKey = this.data.size || 'unklar';
    const multiplier = this.prices.sizeMultiplier[sizeKey] || 1;
    total = total * multiplier;

    // Extras
    if (this.data.extras.length > 0 && this.data.extras[0] !== 'Keine') {
      total += this.data.extras.length * this.prices.extra;
    }

    // Round to nearest 50
    total = Math.round(total / 50) * 50;

    return total;
  }

  showSummary() {
    this.currentStep = 6;
    
    const price = this.calculatePrice();
    const typesFormatted = this.data.projectTypes.length ? this.data.projectTypes.join(', ') : '-';
    const extrasFormatted = this.data.extras.length && this.data.extras[0] !== 'Keine' ? this.data.extras.join(', ') : 'Keine';
    
    const sizeMap = {
      'unter100': 'Unter 100 m²', '100-250': '100–250 m²', '250-500': '250–500 m²', '500-1000': '500–1.000 m²', 'ueber1000': 'Über 1.000 m²', 'unklar': 'Noch unklar'
    };
    const timeMap = {
      'sofort': 'So schnell wie möglich', '4wochen': 'Innerhalb der nächsten 4 Wochen', '1-3monate': 'In 1–3 Monaten', '3-6monate': 'In 3–6 Monaten', 'unklar': 'Noch nicht festgelegt'
    };

    this.bodyEl.innerHTML = `
      <div class="mth-step">
        <div class="mth-demo-banner">
          <strong>Demo-Zusammenfassung:</strong> Dies ist eine Vorschau. Es wurden keine Daten übermittelt.
        </div>

        <div class="mth-summary-section">
          <div class="mth-summary-head">
            <h3 class="mth-summary-title">Projekt</h3>
            <button class="mth-link" data-edit="1">Bearbeiten</button>
          </div>
          <dl class="mth-summary-list">
            <div class="mth-summary-row"><dt>Leistungen</dt><dd>${typesFormatted}</dd></div>
            <div class="mth-summary-row"><dt>Größe</dt><dd>${sizeMap[this.data.size] || '-'} ${this.data.sizeSqm ? `(~${this.data.sizeSqm} m²)` : ''}</dd></div>
            <div class="mth-summary-row"><dt>Zusatzleistungen</dt><dd>${extrasFormatted}</dd></div>
            <div class="mth-summary-row"><dt>Zeitrahmen</dt><dd>${timeMap[this.data.timeframe] || '-'}</dd></div>
            ${this.data.zip ? `<div class="mth-summary-row"><dt>PLZ</dt><dd>${this.data.zip}</dd></div>` : ''}
            ${this.data.wishes ? `<div class="mth-summary-row"><dt>Wünsche</dt><dd>${this.data.wishes}</dd></div>` : ''}
          </dl>
        </div>

        <div class="mth-summary-section">
          <div class="mth-summary-head">
            <h3 class="mth-summary-title">Kontakt</h3>
            <button class="mth-link" data-edit="5">Bearbeiten</button>
          </div>
          <dl class="mth-summary-list">
            <div class="mth-summary-row"><dt>Name</dt><dd>${this.data.firstName} ${this.data.lastName}</dd></div>
            <div class="mth-summary-row"><dt>E-Mail</dt><dd>${this.data.email}</dd></div>
            ${this.data.phone ? `<div class="mth-summary-row"><dt>Telefon</dt><dd>${this.data.phone}</dd></div>` : ''}
          </dl>
        </div>

        <div class="mth-estimate">
          <div class="mth-estimate-head">
            <span class="mth-estimate-title">Unverbindliche Preisorientierung</span>
            <span class="mth-badge-demo">Fiktive Demo</span>
          </div>
          <div class="mth-estimate-amount">ca. ${price.toLocaleString('de-DE')} €</div>
          <ul class="mth-estimate-lines">
            <li><span>Grundpauschale</span><span>${this.prices.base} €</span></li>
            <li><span>Leistungen (${this.data.projectTypes.length})</span><span>${this.data.projectTypes.length * this.prices.type} €</span></li>
            <li><span>Größenfaktor</span><span>x${this.prices.sizeMultiplier[this.data.size] || 1}</span></li>
            <li><span>Zusatzleistungen</span><span>${this.data.extras[0] === 'Keine' ? 0 : this.data.extras.length * this.prices.extra} €</span></li>
          </ul>
          <p class="mth-estimate-note">Dies ist keine echte Kalkulation. Der tatsächliche Preis hängt von vielen weiteren Faktoren ab.</p>
        </div>

        <div class="mth-summary-actions">
          <button class="mth-btn mth-btn-secondary mth-btn-sm" id="mth-copy">Kopieren</button>
          <button class="mth-btn mth-btn-secondary mth-btn-sm" id="mth-print">Drucken</button>
        </div>
        <p class="mth-copy-status" id="mth-copy-status"></p>
      </div>
    `;

    // Change footer
    this.mount.querySelector('.mth-progress').style.display = 'none';
    this.mount.querySelector('.mth-footer').style.display = 'none';

    // Attach summary events
    this.bodyEl.querySelectorAll('[data-edit]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const step = parseInt(e.target.dataset.edit);
        this.currentStep = step;
        this.renderStep(step);
        this.mount.querySelector('.mth-progress').style.display = 'block';
        this.mount.querySelector('.mth-footer').style.display = 'flex';
        this.updateProgress();
      });
    });

    this.bodyEl.querySelector('#mth-copy').addEventListener('click', () => this.copySummary());
    this.bodyEl.querySelector('#mth-print').addEventListener('click', () => this.printSummary());

    // Add submit button to body
    const submitBtn = document.createElement('button');
    submitBtn.className = 'mth-btn mth-btn-accent';
    submitBtn.style.width = '100%';
    submitBtn.style.marginTop = '20px';
    submitBtn.textContent = 'Demo-Anfrage absenden';
    submitBtn.addEventListener('click', () => this.submitDemo());
    this.bodyEl.querySelector('.mth-step').appendChild(submitBtn);
  }

  copySummary() {
    const text = `Projekt: ${this.data.projectTypes.join(', ')}\nGröße: ${this.data.size}\nZusatz: ${this.data.extras.join(', ')}\nZeit: ${this.data.timeframe}\nName: ${this.data.firstName} ${this.data.lastName}\nEmail: ${this.data.email}`;
    navigator.clipboard.writeText(text).then(() => {
      const status = this.bodyEl.querySelector('#mth-copy-status');
      status.textContent = 'In die Zwischenablage kopiert!';
      setTimeout(() => status.textContent = '', 3000);
    });
  }

  printSummary() {
    const printSheet = document.getElementById('mth-print-sheet');
    if (!printSheet) return;

    // Populate print sheet
    printSheet.innerHTML = `
      <h1>Projektanfrage Zusammenfassung</h1>
      <p class="mth-print-meta">Demo-Dokument – Keine echte Anfrage</p>
      
      <h2>Projektdetails</h2>
      <table>
        <tr><th>Leistungen</th><td>${this.data.projectTypes.join(', ')}</td></tr>
        <tr><th>Größe</th><td>${this.data.size}</td></tr>
        <tr><th>Zusatzleistungen</th><td>${this.data.extras.join(', ')}</td></tr>
        <tr><th>Zeitrahmen</th><td>${this.data.timeframe}</td></tr>
        ${this.data.zip ? `<tr><th>PLZ</th><td>${this.data.zip}</td></tr>` : ''}
        ${this.data.wishes ? `<tr><th>Wünsche</th><td>${this.data.wishes}</td></tr>` : ''}
      </table>

      <h2>Kontakt</h2>
      <table>
        <tr><th>Name</th><td>${this.data.firstName} ${this.data.lastName}</td></tr>
        <tr><th>E-Mail</th><td>${this.data.email}</td></tr>
        ${this.data.phone ? `<tr><th>Telefon</th><td>${this.data.phone}</td></tr>` : ''}
      </table>

      <p class="mth-print-disclaimer">Dies ist eine fiktive Beispielrechnung. Es wurde keine echte Anfrage an einen Server gesendet.</p>
    `;

    document.body.classList.add('mth-printing');
    window.print();
    document.body.classList.remove('mth-printing');
  }

  submitDemo() {
    this.currentStep = 7;
    this.bodyEl.innerHTML = `
      <div class="mth-step mth-success">
        <div class="mth-success-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <h3>Ihre Demo-Anfrage wurde erfolgreich simuliert.</h3>
        <p>Vielen Dank für das Testen des Anfrageassistenten.</p>
        <p style="font-size: 0.85rem; margin-top: 20px;">In der finalen Version würden Ihre Daten nun strukturiert an den Betrieb gesendet werden.</p>
        <button class="mth-btn mth-btn-primary" style="margin-top: 24px;" id="mth-restart">Demo neu starten</button>
      </div>
    `;

    this.bodyEl.querySelector('#mth-restart').addEventListener('click', () => {
      this.data = {
        projectTypes: [], size: '', sizeSqm: '', extras: [], timeframe: '', wishes: '', zip: '', firstName: '', lastName: '', email: '', phone: '', privacy: false
      };
      this.currentStep = 1;
      this.renderStep(1);
      this.mount.querySelector('.mth-progress').style.display = 'block';
      this.mount.querySelector('.mth-footer').style.display = 'flex';
      this.updateProgress();
    });
  }
};
