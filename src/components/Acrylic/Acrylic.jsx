import { useEffect } from 'react';

// Os quatro afastadores de inox que prendem a chapa na parede.
export function Standoffs() {
  return (
    <>
      <span className="standoff standoff--tl" aria-hidden="true" />
      <span className="standoff standoff--tr" aria-hidden="true" />
      <span className="standoff standoff--bl" aria-hidden="true" />
      <span className="standoff standoff--br" aria-hidden="true" />
    </>
  );
}

const reducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Move o reflexo do acrílico: com o ponteiro no computador e com a rolagem no celular.
// Um único rAF por quadro, e nada para quem reduz animações.
export function useSheen() {
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const root = document.documentElement;
    let frame = 0;
    let pointerX = null;

    const apply = () => {
      frame = 0;
      const scrollPart = (window.scrollY / Math.max(1, window.innerHeight)) * 38;
      const base = pointerX === null ? 22 : 8 + pointerX * 70;
      root.style.setProperty('--sheen-x', `${(base + scrollPart) % 140}%`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onPointer = (event) => {
      if (event.pointerType !== 'mouse') return;
      pointerX = event.clientX / Math.max(1, window.innerWidth);
      schedule();
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    apply();
    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}
