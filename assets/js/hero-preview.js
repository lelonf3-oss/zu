/**
 * MakerToolHub – Hero Example (Landschafts-Webseite + Beispiel-Assistent unten)
 */
window.MTH = window.MTH || {};

MTH.heroPreview = (function() {
  'use strict';

  function init() {
    const mount = document.getElementById('hero-widget');
    if (!mount) return;

    mount.innerHTML = `
      <div style="width:100%;height:100%;background:#14382b;border-radius:12px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;color:#ffffff;box-sizing:border-box;">
        <div style="background:#1c4737;border:1px solid rgba(255,255,255,0.14);border-radius:10px;padding:10px;">
          <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.06em;color:#f0a458;font-weight:700;">Beispiel-Webseite · Grünwerk Nord</div>
          <svg viewBox="0 0 360 155" width="100%" height="125" style="display:block;margin-top:6px;background:#123226;border-radius:8px;border:1px solid rgba(255,255,255,0.12);" aria-label="Beispiel einer Gartenplanung mit Rollrasen, Terrasse, Hecke und Haus">
            <rect x="14" y="14" width="210" height="127" rx="4" fill="none" stroke="#9db8a9" stroke-dasharray="4 3" stroke-width="1.3"/>
            <text x="24" y="32" fill="#d9efe3" font-size="11" font-family="sans-serif">Rollrasen</text>
            <circle cx="115" cy="76" r="24" fill="none" stroke="#9db8a9" stroke-width="1.2"/>
            <circle cx="115" cy="76" r="3.5" fill="#ffffff"/>
            <text x="103" y="112" fill="#c6dacf" font-size="10" font-family="sans-serif">Baum</text>

            <rect x="242" y="16" width="102" height="62" rx="3" fill="none" stroke="#ffffff" stroke-width="1.5"/>
            <text x="278" y="51" fill="#ffffff" font-size="11" font-family="sans-serif">Haus</text>

            <rect x="14" y="96" width="128" height="45" rx="3" fill="#2c2414" stroke="#e67e00" stroke-width="1.5"/>
            <text x="22" y="115" fill="#f7b96b" font-size="10" font-family="sans-serif">Terrasse, Pflaster</text>

            <path d="M165 138 L342 138 L342 86" fill="none" stroke="#e67e00" stroke-width="4" stroke-linecap="round"/>
            <text x="236" y="130" fill="#e3efe8" font-size="10" font-family="sans-serif">Hecke, geschnitten</text>
          </svg>
        </div>

        <div style="background:#ffffff;color:#162219;border-radius:12px;overflow:hidden;box-shadow:0 10px 24px rgba(0,0,0,0.28);">
          <div style="background:#146c2e;color:#ffffff;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;">
            <span>Grünwerk Nord · Projekt-Assistent</span>
            <span style="background:#e67e00;color:#ffffff;padding:2px 8px;border-radius:999px;font-size:10px;">Beispiel</span>
          </div>
          <div style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <div style="font-size:11.5px;line-height:1.35;">
              <strong>Preisvorschlag + E-Mail an Betrieb</strong><br>
              <span style="color:#556358;">Unten rechts als Beispiel-Widget öffnen</span>
            </div>
            <button type="button" data-open-demo style="background:#e67e00;color:#ffffff;border:0;border-radius:8px;padding:8px 11px;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap;">
              Öffnen
            </button>
          </div>
        </div>
      </div>
    `;
  }

  return { init };
})();
