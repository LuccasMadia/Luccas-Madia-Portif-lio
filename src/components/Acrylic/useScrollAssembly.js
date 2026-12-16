import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Quanto se rola (em telas) com o trilho parado no computador para ele encher de ponta a ponta.
const RAIL_PIN_SCREENS = 1.2;

// Quantas paradas estão acesas: as que a ponta do verde já alcançou (a posição do centro de cada pino,
// no mesmo eixo da ponta). A primeira já nasce acesa: é a que o visitante faz.
export function litStops(reach, pinCenters) {
  const reached = pinCenters.filter((center) => center <= reach + 0.5).length;
  return Math.min(pinCenters.length, Math.max(1, reached));
}

// O trilho pode estar deitado (computador) ou em pé (celular): mede a ponta do verde e os pinos no eixo dele.
function railGeometry(rail) {
  const stops = Array.from(rail.children);
  const vertical = stops.length > 1 && stops[1].offsetTop > stops[0].offsetTop;
  const pinCenter = (stop) => {
    const pin = stop.querySelector('.process__pin') || stop;
    return vertical ? stop.offsetTop + pin.offsetTop + pin.offsetHeight / 2 : stop.offsetLeft + pin.offsetLeft + pin.offsetWidth / 2;
  };
  const fill = getComputedStyle(rail, '::after');
  const start = parseFloat(vertical ? fill.top : fill.left) || 0;
  const end = (vertical ? rail.offsetHeight : rail.offsetWidth) - (parseFloat(vertical ? fill.bottom : fill.right) || 0);
  return { stops, start, length: Math.max(0, end - start), centers: stops.map(pinCenter) };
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
    });

    // o trilho do processo: o verde enche conforme a rolagem e cada parada acende quando ele chega no pino.
    // No computador a seção fica parada no meio da tela enquanto o trilho enche; no celular (trilho em pé)
    // ele enche com a página andando.
    mm.add(
      {
        wide: '(prefers-reduced-motion: no-preference) and (min-width: 901px)',
        narrow: '(prefers-reduced-motion: no-preference) and (max-width: 900px)',
      },
      (context) => {
        const { wide } = context.conditions;
        const rails = gsap.utils.toArray('[data-rail]');
        rails.forEach((rail) => {
          let geometry = railGeometry(rail);
          const light = (progress) => {
            const lit = litStops(geometry.start + progress * geometry.length, geometry.centers);
            geometry.stops.forEach((stop, i) => stop.classList.toggle('is-lit', i < lit));
          };
          rail.classList.add('is-filling'); // com o trilho animado, nome e texto de cada parada só aparecem acesos
          light(0);
          const section = rail.closest('section') || rail;
          gsap.fromTo(
            rail,
            { '--rail-progress': 0 },
            {
              '--rail-progress': 1,
              ease: 'none',
              scrollTrigger: wide
                ? {
                    trigger: section,
                    start: 'center center',
                    end: () => `+=${window.innerHeight * RAIL_PIN_SCREENS}`,
                    pin: true,
                    scrub: 0.6,
                    refreshPriority: 1, // o espaço do pin empurra o que vem abaixo: mede este antes dos outros
                    invalidateOnRefresh: true,
                    onRefresh: () => (geometry = railGeometry(rail)),
                    onUpdate: (self) => light(self.progress),
                  }
                : {
                    trigger: rail,
                    start: 'top 80%',
                    end: 'bottom 45%',
                    scrub: 0.6,
                    onRefresh: () => (geometry = railGeometry(rail)),
                    onUpdate: (self) => light(self.progress),
                  },
            },
          );
        });
        return () =>
          rails.forEach((rail) => {
            rail.classList.remove('is-filling');
            Array.from(rail.children).forEach((stop) => stop.classList.remove('is-lit'));
          });
      },
    );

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
