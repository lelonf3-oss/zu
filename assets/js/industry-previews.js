/**
 * MakerToolHub – Industry Preview Modal
 */
window.MTH = window.MTH || {};

MTH.industryPreview = (function() {
  'use strict';

  let dialog, dialogTitle, dialogDesc, dialogEyebrow, mountPoint, closeBtn;

  function init() {
    dialog = document.getElementById('industry-dialog');
    dialogTitle = document.getElementById('dialog-title');
    dialogDesc = document.getElementById('dialog-desc');
    dialogEyebrow = document.getElementById('dialog-eyebrow');
    mountPoint = document.getElementById('dialog-widget-mount');
    closeBtn = document.getElementById('dialog-close');

    if (!dialog) return;

    // Render Industry Grid
    const grid = document.getElementById('industry-grid');
    if (grid && window.MTH_DATA && window.MTH_DATA.industries) {
      grid.innerHTML = window.MTH_DATA.industries.map(ind => `
        <div class="card industry-card">
          <div class="ind-visual">
            ${ind.icon}
          </div>
          <h3>${ind.name}</h3>
          <p>${ind.description}</p>
          <div class="ind-meta">
            Fragt ab: <span>${ind.features.join(', ')}</span>
          </div>
          <button class="btn btn-secondary btn-sm" data-industry="${ind.id}">Beispiel ansehen</button>
        </div>
      `).join('');

      // Attach events
      grid.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-industry]');
        if (btn) {
          openModal(btn.dataset.industry);
        }
      });
    }

    closeBtn.addEventListener('click', () => {
      dialog.close();
      mountPoint.innerHTML = ''; // Clean up widget
    });

    // Close on backdrop click
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
        mountPoint.innerHTML = '';
      }
    });
  }

  function openModal(industryId) {
    const industry = window.MTH_DATA.industries.find(i => i.id === industryId);
    if (!industry) return;

    dialogEyebrow.textContent = 'Branchen-Beispiel';
    dialogTitle.textContent = industry.name;
    dialogDesc.textContent = industry.description;

    mountPoint.innerHTML = ''; // Clear previous

    // Instantiate widget with selected industry
    new MTH.Widget({
      mountElement: mountPoint,
      isInline: true,
      industry: industryId
    });

    dialog.showModal();
  }

  return { init };
})();
