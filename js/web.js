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
