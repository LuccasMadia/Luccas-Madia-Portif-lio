import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Quantas paradas do trilho estão acesas para um avanço de 0 a 1.
// A primeira já nasce acesa: é a que o visitante faz.
export function litStops(progress, total) {
  if (total < 2) return total;
  return Math.min(total, 1 + Math.floor(progress * (total - 1) + 1e-6));
}

// Monta as placas conforme a rolagem:
// - [data-reveal]: títulos e textos sobem um pouco e aparecem;
// - [data-assemble]: a placa sobe e assenta, os pinos encaixam e o reflexo passa uma vez;
// - [data-rail]: o trilho do processo enche e acende as paradas.
// Só transform e opacidade, cada animação roda uma vez; quem reduz animações vê tudo parado.
export function useScrollAssembly() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray('[data-assemble]').forEach((el) => {
        const pins = gsap.utils.toArray(el.querySelectorAll(':scope > .standoff'));
        const tl = gsap.timeline({
          delay: Number(el.dataset.assembleDelay) || 0,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
        tl.from(el, { y: 48, autoAlpha: 0, duration: 0.9, ease: 'power3.out' });
        if (pins.length) {
          tl.from(pins, { scale: 0.3, autoAlpha: 0, duration: 0.35, ease: 'back.out(2.2)', stagger: 0.06 }, '-=0.4');
        }
        if (el.classList.contains('acrylic')) {
          tl.fromTo(
            el,
            { '--sheen-x': '-30%' },
            { '--sheen-x': '150%', duration: 1.1, ease: 'power2.inOut', clearProps: '--sheen-x' },
            '-=0.25',
          );
        }
      });

      const rails = gsap.utils.toArray('[data-rail]');
      rails.forEach((rail) => {
        const stops = Array.from(rail.children);
        const light = (progress) => {
          const lit = litStops(progress, stops.length);
          stops.forEach((stop, i) => stop.classList.toggle('is-lit', i < lit));
        };
        light(0);
        gsap.fromTo(
          rail,
          { '--rail-progress': 0 },
          {
            '--rail-progress': 1,
            ease: 'none',
            scrollTrigger: {
              trigger: rail,
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: 0.6,
              onUpdate: (self) => light(self.progress),
            },
          },
        );
      });

      return () => rails.forEach((rail) => Array.from(rail.children).forEach((stop) => stop.classList.remove('is-lit')));
    });

    // a abertura e as fontes mudam a altura da página: recalcula os pontos de disparo
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh, () => {});

    return () => {
      window.removeEventListener('load', refresh);
      mm.revert();
    };
  }, []);
}
