/**
 * MakerToolHub – Main Initialization
 */
document.addEventListener('DOMContentLoaded', () => {
  // Core UI
  if (window.MTH && window.MTH.core) {
    window.MTH.core.init();
  }

  // Forms
  if (window.MTH && window.MTH.contactForm) {
    window.MTH.contactForm.init();
  }

  // Hero Preview
  if (window.MTH && window.MTH.heroPreview) {
    window.MTH.heroPreview.init();
  }

  // Industry Previews
  if (window.MTH && window.MTH.industryPreview) {
    window.MTH.industryPreview.init();
  }

  // Floating Demo Launcher Setup
  const launcher = document.getElementById('mth-launcher');
  let activeWidget = null;
  let demoRoot = document.querySelector('.demo-root');

  if (launcher && !demoRoot) {
    demoRoot = document.createElement('div');
    demoRoot.className = 'demo-root';
    document.body.appendChild(demoRoot);
  }

  if (launcher) {
    launcher.addEventListener('click', () => {
      if (activeWidget) {
        // Close
        demoRoot.innerHTML = '';
        launcher.classList.remove('is-open');
        activeWidget = null;
      } else {
        // Open
        activeWidget = new MTH.Widget({
          mountElement: demoRoot,
          isInline: false,
          industry: 'garden',
          onClose: () => {
            launcher.classList.remove('is-open');
            activeWidget = null;
          }
        });
        launcher.classList.add('is-open');
      }
    });
  }

  // FIX 1: Live-Demo Buttons ("Live-Demo ausprobieren", "Live-Demo testen")
  const demoButtons = document.querySelectorAll('[data-action="open-demo"]');
  demoButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      // 1. Sanft zur Live-Demo Sektion scrollen
      const demoSection = document.getElementById('live-demo');
      if (demoSection) {
        demoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      // 2. Das Widget öffnen (falls noch nicht offen)
      if (launcher && !activeWidget) {
        // Kurze Verzögerung, damit der Scrollvorgang startet, bevor das Widget aufploppt
        setTimeout(() => {
          launcher.click();
        }, 300);
      }
    });
  });
});
