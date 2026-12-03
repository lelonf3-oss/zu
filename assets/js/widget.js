/**
 * MakerToolHub – Projekt-Assistent Widget (4 Schritte, Preisvorschlag & E-Mail-Benachrichtigung)
 */
window.MTH = window.MTH || {};

MTH.Widget = class {
  constructor(options) {
    this.mount = options.mountElement;
    this.isInline = options.isInline || false;
    this.industry = options.industry || 'garden';
    this.onClose = options.onClose || null;
    this.companyName = options.companyName || 'Grünwerk Nord';
    this.widgetTitle = options.widgetTitle || 'Projekt-Assistent';
    this.notifyEndpoint = options.notifyEndpoint || ''; // Optionaler Webhook / Form-Endpoint für echte Betrieb-E-Mail

    this.totalSteps = 4;
    this.currentStep = 1;
    this.viewMode = 'step'; // 'step' | 'summary' | 'sent'

    this.stepMeta = {
      1: { label: 'Projekt & Fläche' },
      2: { label: 'Umfang & Extras' },
      3: { label: 'Zeitraum & Ort' },
      4: { label: 'Kontaktdaten' }
    };

    this.projectOptions = [
      {
        value: 'Gartenpflege & Heckenschnitt',
        title: 'Gartenpflege & Heckenschnitt',
        desc: 'Rasen, Beete, Hecken und Grünschnitt – einmalig oder regelmäßig',
        ratePerSqm: 4.5,
        flatAdd: 120,
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V12"/><path d="M12 12C12 7 7.5 4 3 4c0 5 3.5 8 9 8z"/><path d="M12 10c0-4.5 4-7.5 9-7.5 0 4.5-3.5 7.5-9 7.5z"/></svg>'
      },
      {
        value: 'Rollrasen & Rasenneuanlage',
        title: 'Rollrasen & Rasenneuanlage',
        desc: 'Bodenvorbereitung, Verlegung und Anwachspflege für einen neuen Rasen',
        ratePerSqm: 18,
        flatAdd: 250,
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M9 10v10"/><path d="M15 10v10"/></svg>'
      },
      {
        value: 'Terrasse & Pflasterarbeiten',
        title: 'Terrasse & Pflasterarbeiten',
        desc: 'Terrassen, Wege und Einfahrten mit sauberem Unterbau und Gefälle',
        ratePerSqm: 75,
        flatAdd: 450,
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="8" height="6" rx="1"/><rect x="13" y="5" width="8" height="6" rx="1"/><rect x="3" y="13" width="11" height="6" rx="1"/><rect x="16" y="13" width="5" height="6" rx="1"/></svg>'
      },
      {
        value: 'Baum- & Heckenarbeiten',
        title: 'Baum- & Heckenarbeiten',
        desc: 'Heckenschnitt, Baumpflege und Rückschnitt inklusive Schnittgut',
        ratePerSqm: 9,
        flatAdd: 180,
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-7"/><path d="M7 15h10l-5-11-5 11z"/></svg>'
      }
    ];

    this.sizeOptions = [
      { value: 'bis-50', label: 'Bis 50 m²', sqm: 40 },
      { value: '50-150', label: '50–150 m²', sqm: 100 },
      { value: '150-300', label: '150–300 m²', sqm: 220 },
      { value: 'ueber-300', label: 'Über 300 m²', sqm: 380 }
    ];

    this.extraOptions = [
      { value: 'Grünschnitt- & Materialentsorgung', add: 140 },
      { value: 'Materiallieferung frei Grundstück', add: 160 },
      { value: 'Erdarbeiten & Planum', add: 280 },
      { value: 'Bewässerung oder Beleuchtung', add: 320 },
      { value: 'Regelmäßige Pflege vereinbaren', add: 90 },
      { value: 'Keine Extras', add: 0 }
    ];

    this.timeframeOptions = [
      { value: 'Schnellstmöglich', label: 'Schnellstmöglich' },
      { value: 'Innerhalb von 4 Wochen', label: 'Innerhalb von 4 Wochen' },
      { value: 'In 1–3 Monaten', label: 'In 1–3 Monaten' },
      { value: 'Dieses Jahr / flexibel', label: 'Dieses Jahr / flexibel' }
    ];

    this.resetData();
    this.renderShell();
    this.bindEvents();
    this.render();
  }

  resetData() {
    this.data = {
      projects: [],
      sizeKey: '50-150',
      exactSqm: '',
      extras: [],
      timeframe: 'Innerhalb von 4 Wochen',
      zip: '',
      notes: '',
      name: '',
      email: '',
      phone: '',
      privacy: false,
      lastMailStatus: ''
    };
  }

  renderShell() {
    this.mount.innerHTML = `
      <div class="mth-widget ${this.isInline ? 'is-inline' : 'is-floating'}" role="region" aria-label="${this.escapeHtml(this.widgetTitle)}">
        <div class="mth-top-green">
          <div class="mth-top-row">
            <div class="mth-top-titles">
              <span class="mth-kicker">${this.escapeHtml(this.companyName)}</span>
              <h2 class="mth-main-title">${this.escapeHtml(this.widgetTitle)}</h2>
            </div>
            <button type="button" class="mth-x-btn" id="mth-close" aria-label="Assistent schließen">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <div class="mth-step-meta">
            <span id="mth-step-counter">Schritt 1 von 4</span>
            <span id="mth-step-name">Projekt &amp; Fläche</span>
          </div>
          <div class="mth-segments" id="mth-segments" aria-hidden="true">
            <span class="mth-seg"></span>
            <span class="mth-seg"></span>
            <span class="mth-seg"></span>
            <span class="mth-seg"></span>
          </div>
        </div>

        <div class="mth-content" id="mth-content" tabindex="-1"></div>

        <div class="mth-bottom-bar" id="mth-bottom-bar">
          <button type="button" class="mth-back-btn" id="mth-back" style="display:none;">← Zurück</button>
          <div class="mth-bottom-spacer"></div>
          <button type="button" class="mth-next-orange" id="mth-next">
            <span>Weiter</span>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    `;

    this.contentEl = this.mount.querySelector('#mth-content');
    this.backBtn = this.mount.querySelector('#mth-back');
    this.nextBtn = this.mount.querySelector('#mth-next');
    this.closeBtn = this.mount.querySelector('#mth-close');
    this.stepCounterEl = this.mount.querySelector('#mth-step-counter');
    this.stepNameEl = this.mount.querySelector('#mth-step-name');
    this.segments = Array.from(this.mount.querySelectorAll('.mth-seg'));
    this.bottomBar = this.mount.querySelector('#mth-bottom-bar');
  }

  bindEvents() {
    this.closeBtn.addEventListener('click', () => {
      if (this.isInline) {
        this.resetData();
        this.currentStep = 1;
        this.viewMode = 'step';
        this.render();
      } else {
        this.mount.innerHTML = '';
        if (typeof this.onClose === 'function') this.onClose();
      }
    });

    this.backBtn.addEventListener('click', () => {
      if (this.viewMode === 'summary') {
        this.viewMode = 'step';
        this.currentStep = this.totalSteps;
        this.render();
      } else if (this.currentStep > 1) {
        this.currentStep--;
        this.render();
      }
    });

    this.nextBtn.addEventListener('click', () => {
      if (!this.validateCurrentStep()) return;

      if (this.currentStep < this.totalSteps) {
        this.currentStep++;
        this.render();
      } else {
        this.viewMode = 'summary';
        this.render();
      }
    });

    this.contentEl.addEventListener('change', (e) => this.handleFieldChange(e));
    this.contentEl.addEventListener('input', (e) => this.handleFieldChange(e));
  }

  handleFieldChange(e) {
    const el = e.target;
    if (!el || !el.name) return;

    if (el.name === 'projects' && el.type === 'checkbox') {
      if (el.checked) {
        if (!this.data.projects.includes(el.value)) this.data.projects.push(el.value);
      } else {
        this.data.projects = this.data.projects.filter((v) => v !== el.value);
      }
      this.syncCardActiveStates('projects');
    } else if (el.name === 'sizeKey' && el.type === 'radio') {
      this.data.sizeKey = el.value;
      this.syncCardActiveStates('sizeKey');
    } else if (el.name === 'extras' && el.type === 'checkbox') {
      if (el.value === 'Keine Extras' && el.checked) {
        this.data.extras = ['Keine Extras'];
      } else if (el.checked) {
        this.data.extras = this.data.extras.filter((v) => v !== 'Keine Extras');
        if (!this.data.extras.includes(el.value)) this.data.extras.push(el.value);
      } else {
        this.data.extras = this.data.extras.filter((v) => v !== el.value);
      }
      this.syncExtrasChecks();
    } else if (el.name === 'timeframe' && el.type === 'radio') {
      this.data.timeframe = el.value;
      this.syncCardActiveStates('timeframe');
    } else if (el.name === 'privacy' && el.type === 'checkbox') {
      this.data.privacy = el.checked;
    } else {
      this.data[el.name] = el.value;
    }
  }

  syncCardActiveStates(fieldName) {
    this.contentEl.querySelectorAll(`input[name="${fieldName}"]`).forEach((input) => {
      const card = input.closest('.mth-pick-card');
      if (!card) return;
      const active = fieldName === 'projects'
        ? this.data.projects.includes(input.value)
        : this.data[fieldName] === input.value;
      input.checked = active;
      card.classList.toggle('is-selected', active);
    });
  }

  syncExtrasChecks() {
    this.contentEl.querySelectorAll('input[name="extras"]').forEach((input) => {
      const active = this.data.extras.includes(input.value);
      input.checked = active;
      input.closest('.mth-chip-check')?.classList.toggle('is-selected', active);
    });
  }

  updateTopProgress() {
    const activeIndex = this.viewMode === 'summary' || this.viewMode === 'sent' ? this.totalSteps : this.currentStep;
    this.stepCounterEl.textContent = `Schritt ${activeIndex} von ${this.totalSteps}`;
    this.stepNameEl.textContent =
      this.viewMode === 'summary'
        ? 'Preisvorschlag & Versand'
        : this.viewMode === 'sent'
          ? 'Anfrage übermittelt'
          : (this.stepMeta[this.currentStep]?.label || '');

    this.segments.forEach((seg, idx) => {
      const stepNum = idx + 1;
      seg.classList.toggle('is-done', stepNum < activeIndex || this.viewMode === 'sent');
      seg.classList.toggle('is-current', stepNum === activeIndex && this.viewMode !== 'sent');
    });
  }

  render() {
    this.updateTopProgress();

    if (this.viewMode === 'summary') {
      this.bottomBar.style.display = 'none';
      this.renderSummary();
      return;
    }

    if (this.viewMode === 'sent') {
      this.bottomBar.style.display = 'none';
      this.renderSentConfirmation();
      return;
    }

    this.bottomBar.style.display = 'flex';
    this.backBtn.style.display = this.currentStep > 1 ? 'inline-flex' : 'none';
    this.nextBtn.innerHTML = this.currentStep === this.totalSteps
      ? '<span>Preisvorschlag anzeigen</span><span aria-hidden="true">›</span>'
      : '<span>Weiter</span><span aria-hidden="true">›</span>';

    if (this.currentStep === 1) {
      this.contentEl.innerHTML = `
        <h3 class="mth-sec-title">Was haben Sie vor?</h3>
        <p class="mth-sec-sub">Wählen Sie die Projektart und geben Sie den ungefähren Umfang an.</p>

        <div class="mth-card-grid-2">
          ${this.projectOptions.map((item) => {
            const checked = this.data.projects.includes(item.value);
            return `
              <label class="mth-pick-card ${checked ? 'is-selected' : ''}">
                <input type="checkbox" name="projects" value="${this.escapeHtml(item.value)}" ${checked ? 'checked' : ''}>
                <div class="mth-pick-icon">${item.icon}</div>
                <div class="mth-pick-title">${this.escapeHtml(item.title)}</div>
                <div class="mth-pick-desc">${this.escapeHtml(item.desc)}</div>
              </label>
            `;
          }).join('')}
        </div>

        <div class="mth-inline-block">
          <span class="mth-mini-label">Ungefähre Fläche</span>
          <div class="mth-pill-row">
            ${this.sizeOptions.map((s) => {
              const active = this.data.sizeKey === s.value;
              return `
                <label class="mth-pill-choice ${active ? 'is-selected' : ''}">
                  <input type="radio" name="sizeKey" value="${s.value}" ${active ? 'checked' : ''}>
                  <span>${this.escapeHtml(s.label)}</span>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <div class="mth-field-compact">
          <label for="mth-exact-sqm">Genaue m² (optional)</label>
          <input type="number" id="mth-exact-sqm" name="exactSqm" min="1" placeholder="z. B. 120" value="${this.escapeHtml(this.data.exactSqm)}">
        </div>

        <div class="mth-err-box" id="mth-err" role="alert"></div>
      `;
    } else if (this.currentStep === 2) {
      this.contentEl.innerHTML = `
        <h3 class="mth-sec-title">Umfang &amp; Zusatzleistungen</h3>
        <p class="mth-sec-sub">Was soll der Betrieb direkt mit einplanen?</p>

        <div class="mth-check-stack">
          ${this.extraOptions.map((ex) => {
            const active = this.data.extras.includes(ex.value);
            return `
              <label class="mth-chip-check ${active ? 'is-selected' : ''}">
                <input type="checkbox" name="extras" value="${this.escapeHtml(ex.value)}" ${active ? 'checked' : ''}>
                <span>${this.escapeHtml(ex.value)}</span>
                ${ex.add > 0 ? `<small>+${ex.add} €</small>` : '<small>0 €</small>'}
              </label>
            `;
          }).join('')}
        </div>

        <div class="mth-field-compact">
          <label for="mth-notes">Besonderheiten oder Wünsche (optional)</label>
          <textarea id="mth-notes" name="notes" rows="3" placeholder="Zugang, Gefälle, Altpflanzen, Wunsch-Details...">${this.escapeHtml(this.data.notes)}</textarea>
        </div>

        <div class="mth-err-box" id="mth-err" role="alert"></div>
      `;
    } else if (this.currentStep === 3) {
      this.contentEl.innerHTML = `
        <h3 class="mth-sec-title">Zeitraum &amp; Einsatzort</h3>
        <p class="mth-sec-sub">Wann soll gestartet werden und wo findet das Projekt statt?</p>

        <div class="mth-pill-row" style="margin-bottom:14px;">
          ${this.timeframeOptions.map((tf) => {
            const active = this.data.timeframe === tf.value;
            return `
              <label class="mth-pill-choice ${active ? 'is-selected' : ''}">
                <input type="radio" name="timeframe" value="${this.escapeHtml(tf.value)}" ${active ? 'checked' : ''}>
                <span>${this.escapeHtml(tf.label)}</span>
              </label>
            `;
          }).join('')}
        </div>

        <div class="mth-field-compact">
          <label for="mth-zip">Postleitzahl / Ort (optional)</label>
          <input type="text" id="mth-zip" name="zip" placeholder="z. B. 25421 Pinneberg" value="${this.escapeHtml(this.data.zip)}">
        </div>

        <div class="mth-err-box" id="mth-err" role="alert"></div>
      `;
    } else if (this.currentStep === 4) {
      this.contentEl.innerHTML = `
        <h3 class="mth-sec-title">Ihre Kontaktdaten</h3>
        <p class="mth-sec-sub">Für Ihren Preisvorschlag und die direkte Benachrichtigung an ${this.escapeHtml(this.companyName)}.</p>

        <div class="mth-field-compact">
          <label for="mth-name">Name *</label>
          <input type="text" id="mth-name" name="name" placeholder="Vor- und Nachname" value="${this.escapeHtml(this.data.name)}">
        </div>

        <div class="mth-field-compact">
          <label for="mth-email">E-Mail-Adresse *</label>
          <input type="email" id="mth-email" name="email" placeholder="name@beispiel.de" value="${this.escapeHtml(this.data.email)}">
        </div>

        <div class="mth-field-compact">
          <label for="mth-phone">Telefon (optional)</label>
          <input type="tel" id="mth-phone" name="phone" placeholder="Für Rückfragen" value="${this.escapeHtml(this.data.phone)}">
        </div>

        <label class="mth-consent-line">
          <input type="checkbox" name="privacy" ${this.data.privacy ? 'checked' : ''}>
          <span>Ich stimme der Verarbeitung meiner Angaben zur Erstellung des Preisvorschlags und der Anfrage-Benachrichtigung zu. *</span>
        </label>

        <div class="mth-err-box" id="mth-err" role="alert"></div>
      `;
    }

    this.contentEl.scrollTop = 0;
  }

  validateCurrentStep() {
    const errEl = this.contentEl.querySelector('#mth-err');
    if (errEl) errEl.textContent = '';

    if (this.currentStep === 1) {
      if (this.data.projects.length === 0) {
        if (errEl) errEl.textContent = 'Bitte wählen Sie mindestens eine Projektart aus.';
        return false;
      }
    } else if (this.currentStep === 4) {
      const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!this.data.name.trim()) {
        if (errEl) errEl.textContent = 'Bitte geben Sie Ihren Namen ein.';
        return false;
      }
      if (!emailRx.test(this.data.email.trim())) {
        if (errEl) errEl.textContent = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
        return false;
      }
      if (!this.data.privacy) {
        if (errEl) errEl.textContent = 'Bitte bestätigen Sie den Datenschutzhinweis.';
        return false;
      }
    }

    return true;
  }

  getEffectiveSqm() {
    const typed = parseFloat(this.data.exactSqm);
    if (!Number.isNaN(typed) && typed > 0) return typed;
    const found = this.sizeOptions.find((s) => s.value === this.data.sizeKey);
    return found ? found.sqm : 100;
  }

  calculatePriceProposal() {
    const sqm = this.getEffectiveSqm();
    let base = 0;

    if (this.data.projects.length === 0) {
      base = 650;
    } else {
      this.data.projects.forEach((projName) => {
        const opt = this.projectOptions.find((p) => p.value === projName);
        if (opt) {
          base += opt.flatAdd + sqm * opt.ratePerSqm;
        }
      });
      if (this.data.projects.length > 1) {
        base *= 0.92; // Kombi-Vorteil bei mehreren Leistungen
      }
    }

    let extrasSum = 0;
    this.data.extras.forEach((exName) => {
      const ex = this.extraOptions.find((o) => o.value === exName);
      if (ex) extrasSum += ex.add;
    });

    const totalMid = Math.round((base + extrasSum) / 50) * 50;
    const low = Math.max(150, Math.round((totalMid * 0.88) / 50) * 50);
    const high = Math.max(low + 150, Math.round((totalMid * 1.15) / 50) * 50);

    return { sqm, extrasSum, low, high, totalMid };
  }

  buildStructuredSummaryText() {
    const p = this.calculatePriceProposal();
    const sizeLabel = this.sizeOptions.find((s) => s.value === this.data.sizeKey)?.label || '50–150 m²';
    return [
      `ANFRAGE-BENACHRICHTIGUNG – ${this.companyName}`,
      `----------------------------------------`,
      `Leistungen: ${this.data.projects.join(', ') || 'Nicht angegeben'}`,
      `Fläche: ${sizeLabel}${this.data.exactSqm ? ` (${this.data.exactSqm} m² angegeben)` : ` (ca. ${p.sqm} m²)`}`,
      `Zusatzleistungen: ${this.data.extras.length ? this.data.extras.join(', ') : 'Keine'}`,
      `Zeitraum: ${this.data.timeframe}`,
      `Ort / PLZ: ${this.data.zip || 'Nicht angegeben'}`,
      `Notizen: ${this.data.notes || 'Keine'}`,
      `Preisvorschlag (unverbindlich): ${p.low.toLocaleString('de-DE')} € – ${p.high.toLocaleString('de-DE')} € (Richtwert ca. ${p.totalMid.toLocaleString('de-DE')} €)`,
      `----------------------------------------`,
      `Kunde: ${this.data.name}`,
      `E-Mail: ${this.data.email}`,
      `Telefon: ${this.data.phone || 'Nicht angegeben'}`
    ].join('\n');
  }

  renderSummary() {
    const p = this.calculatePriceProposal();
    const sizeLabel = this.sizeOptions.find((s) => s.value === this.data.sizeKey)?.label || '50–150 m²';

    this.contentEl.innerHTML = `
      <div class="mth-proposal-box">
        <div class="mth-proposal-tag">Unverbindlicher Preisvorschlag</div>
        <div class="mth-proposal-range">${p.low.toLocaleString('de-DE')} € – ${p.high.toLocaleString('de-DE')} €</div>
        <div class="mth-proposal-sub">Kalkulationsbasis: ca. ${p.sqm} m² · ${this.data.projects.length || 1} Leistungsbereich(e) · inkl. Extras (${p.extrasSum} €)</div>
      </div>

      <div class="mth-summary-card">
        <div class="mth-sum-row"><span>Leistungen</span><strong>${this.escapeHtml(this.data.projects.join(', '))}</strong></div>
        <div class="mth-sum-row"><span>Fläche</span><strong>${this.escapeHtml(sizeLabel)}${this.data.exactSqm ? ` (${this.escapeHtml(this.data.exactSqm)} m²)` : ''}</strong></div>
        <div class="mth-sum-row"><span>Extras</span><strong>${this.escapeHtml(this.data.extras.length ? this.data.extras.join(', ') : 'Keine')}</strong></div>
        <div class="mth-sum-row"><span>Zeitraum / Ort</span><strong>${this.escapeHtml(this.data.timeframe)}${this.data.zip ? ` · ${this.escapeHtml(this.data.zip)}` : ''}</strong></div>
        <div class="mth-sum-row"><span>Kontakt</span><strong>${this.escapeHtml(this.data.name)} (${this.escapeHtml(this.data.email)})</strong></div>
      </div>

      <div class="mth-action-row">
        <button type="button" class="mth-sec-action" id="mth-copy-btn">Zusammenfassung kopieren</button>
        <button type="button" class="mth-sec-action" id="mth-edit-btn">Angaben ändern</button>
      </div>
      <div class="mth-copy-feedback" id="mth-copy-feedback"></div>

      <button type="button" class="mth-send-btn" id="mth-send-notify">
        Anfrage &amp; Benachrichtigung an Betrieb senden
      </button>
    `;

    this.contentEl.querySelector('#mth-edit-btn').addEventListener('click', () => {
      this.viewMode = 'step';
      this.currentStep = 1;
      this.render();
    });

    this.contentEl.querySelector('#mth-copy-btn').addEventListener('click', async () => {
      const fb = this.contentEl.querySelector('#mth-copy-feedback');
      try {
        await navigator.clipboard.writeText(this.buildStructuredSummaryText());
        if (fb) fb.textContent = 'Strukturierte Anfrage in die Zwischenablage kopiert.';
      } catch (_) {
        if (fb) fb.textContent = 'Kopieren im Browser blockiert – bitte manuell markieren.';
      }
    });

    this.contentEl.querySelector('#mth-send-notify').addEventListener('click', async () => {
      const btn = this.contentEl.querySelector('#mth-send-notify');
      btn.disabled = true;
      btn.textContent = 'Benachrichtigung wird vorbereitet...';

      const payload = {
        company: this.companyName,
        projects: this.data.projects,
        sizeKey: this.data.sizeKey,
        exactSqm: this.data.exactSqm,
        extras: this.data.extras,
        timeframe: this.data.timeframe,
        zip: this.data.zip,
        notes: this.data.notes,
        priceProposal: p,
        customer: {
          name: this.data.name,
          email: this.data.email,
          phone: this.data.phone
        },
        summaryText: this.buildStructuredSummaryText()
      };

      if (this.notifyEndpoint) {
        try {
          const res = await fetch(this.notifyEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
          });
          this.data.lastMailStatus = res.ok
            ? 'Die strukturierte Anfrage wurde per E-Mail an den Betrieb übermittelt.'
            : 'Webhook antwortete mit Status ' + res.status + ' – Vorschau-Bestätigung aktiv.';
        } catch (_) {
          this.data.lastMailStatus = 'Kein aktiver Netzwerk-Endpoint erreichbar – Vorschau-Bestätigung aktiv.';
        }
      } else {
        this.data.lastMailStatus = 'Strukturierte E-Mail-Benachrichtigung an den Betrieb ist fertig aufbereitet (Endpoint für Live-Versand hinterlegbar).';
      }

      this.viewMode = 'sent';
      this.render();
    });
  }

  renderSentConfirmation() {
    this.contentEl.innerHTML = `
      <div class="mth-done-box">
        <div class="mth-done-badge">✓</div>
        <h3>Anfrage &amp; Preisvorschlag erstellt</h3>
        <p>${this.escapeHtml(this.data.lastMailStatus)}</p>
        <pre class="mth-mail-preview">${this.escapeHtml(this.buildStructuredSummaryText())}</pre>
        <button type="button" class="mth-next-orange" id="mth-restart-btn" style="width:100%;justify-content:center;margin-top:12px;">
          <span>Neue Anfrage starten</span>
        </button>
      </div>
    `;

    this.contentEl.querySelector('#mth-restart-btn').addEventListener('click', () => {
      this.resetData();
      this.currentStep = 1;
      this.viewMode = 'step';
      this.render();
    });
  }

  escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
};
