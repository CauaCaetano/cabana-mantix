import './calma.js';
import { semMovimento, entra, passo } from './viva.js';
const topo = document.querySelector('.topo'), cheio = () => topo.classList.toggle('cheio', scrollY > innerWidth * .06); addEventListener('scroll', cheio, { passive: true }); cheio();
entra('.mx-s, .mx-q, .mx-fresta, .mx-linhas figure, .mx-lugar section', '0px 0px -10% 0px');
// Andar no túnel: teto, vigas e fundo crescem em ritmos diferentes com a rolagem e seguem o ponteiro de leve.
const t = document.querySelector('.mx-tunel');
if (t && !semMovimento) {
  document.documentElement.classList.add('anda');
  let x = 0, y = 0, ax = 0, ay = 0, ar = 0, vivo = 0;
  const quadro = () => { const r = Math.min(1, scrollY / (t.offsetHeight || 1)); ax += (x - ax) * .07; ay += (y - ay) * .07; ar += (r - ar) * .16; t.style.setProperty('--x', ax.toFixed(3)); t.style.setProperty('--y', ay.toFixed(3)); t.style.setProperty('--r', ar.toFixed(3)); vivo = Math.abs(x - ax) + Math.abs(y - ay) + Math.abs(r - ar) > .002 ? requestAnimationFrame(quadro) : 0; }, liga = () => { vivo ||= requestAnimationFrame(quadro); };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { x = e.clientX / innerWidth * 2 - 1; y = e.clientY / innerHeight * 2 - 1; liga(); } }, { passive: true }); addEventListener('scroll', liga, { passive: true });
}
