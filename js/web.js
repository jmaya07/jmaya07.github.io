// En Navidad (del 1 de diciembre al 7 de enero, como en el juego) la web se nieva y los logos llevan gorro
const hoy = new Date();
const navidad = hoy.getMonth() === 11 || (hoy.getMonth() === 0 && hoy.getDate() < 8);
if (navidad) document.documentElement.classList.add('navidad');

addEventListener('DOMContentLoaded', () => {
  const portada = document.querySelector('.portada');
  if (navidad && portada) {
    for (let i = 0; i < 45; i++) {
      const copo = document.createElement('i');
      const tam = 4 + Math.random() * 8;
      copo.className = 'copo';
      copo.setAttribute('aria-hidden', 'true');
      copo.style.cssText = `left:${Math.random() * 100}%;width:${tam}px;height:${tam}px;animation-duration:${7 + Math.random() * 8}s;animation-delay:-${Math.random() * 15}s`;
      portada.append(copo);
    }
  }

  // El tráiler: YouTube no se carga hasta que alguien lo pide
  document.querySelectorAll('[data-video]').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const video = document.createElement('iframe');
    video.src = `https://www.youtube-nocookie.com/embed/${a.dataset.video}?autoplay=1&rel=0`;
    video.title = 'Tráiler de Mapher Game 2.0';
    video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    video.allowFullscreen = true;
    a.replaceWith(video);
    video.focus();
  }));

  const visor = document.querySelector('dialog');
  if (!visor) return;
  const grande = visor.querySelector('img');
  document.querySelectorAll('.packs button').forEach(b => b.addEventListener('click', () => {
    const img = b.querySelector('img');
    grande.src = img.src;
    grande.alt = img.alt;
    visor.showModal();
  }));
  visor.addEventListener('click', e => { if (e.target !== grande) visor.close(); });
});
