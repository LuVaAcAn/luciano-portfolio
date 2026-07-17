// Ocultar Loader
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 300);
});

document.getElementById('year').textContent = new Date().getFullYear();
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll('.reveal');

if (reduceMotion) {
  revealEls.forEach(el => el.classList.add('in'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in'), i * 70);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => io.observe(el));
}

// Evento de Wiggle/Shake al clickear las tarjetas
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousedown', function() {
    if (reduceMotion) return;
    
    this.classList.remove('shake');
    void this.offsetWidth; 
    this.classList.add('shake');
  });
});

const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const value = btn.getAttribute('data-copy');
    const label = btn.getAttribute('data-label') || 'Dato';
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copiado: ${value}`);
    } catch {
      showToast(value);
    }
  });
});

document.querySelectorAll('.chip[data-link]').forEach(chip => {
  chip.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(chip.getAttribute('data-link'), '_blank', 'noopener');
  });
});