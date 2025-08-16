// main.js — inicialización única y segura
document.addEventListener('DOMContentLoaded', () => {
  // --- Tooltips ---
  const tooltipTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.forEach(el => new bootstrap.Tooltip(el));

  // --- Popovers ---
  const popoverTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="popover"]'));
  popoverTriggerList.forEach(el => new bootstrap.Popover(el));

  // --- Modal Promoción (mostrar 1 vez por sesión y limpiar backdrop) ---
  const promoEl = document.getElementById('promoModal');
  if (promoEl) {
    const modal = bootstrap.Modal.getOrCreateInstance(promoEl, {
      backdrop: true,
      keyboard: true,
    });

    // Una vez por seccion
    if (!sessionStorage.getItem('promoShown')) {
      setTimeout(() => {
        modal.show();
        sessionStorage.setItem('promoShown', '1');
      }, 5000);
    }

    
    promoEl.addEventListener('hidden.bs.modal', () => {
      document.body.classList.remove('modal-open');
      document.body.style.removeProperty('padding-right');
      document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
    });
  }

});
