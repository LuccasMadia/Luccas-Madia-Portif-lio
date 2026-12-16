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
// - [data-assemble]: a placa sobe e assenta e o reflexo passa uma vez;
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
        const tl = gsap.timeline({
          delay: Number(el.dataset.assembleDelay) || 0,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
        tl.from(el, { y: 48, autoAlpha: 0, duration: 0.9, ease: 'power3.out' });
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

    // o trilho do processo, em dois tempos:
    // 1. chegando na seção, o trilho de inox se desenha (os pinos aparecem quando ele passa) e o título entra;
    // 2. o verde enche conforme a rolagem e cada parada acende (e mostra nome e texto) quando ele chega no pino.
    // No computador a seção fica parada no meio da tela enquanto o verde enche; no celular (trilho em pé)
    // tudo acontece com a página andando.
    mm.add(
      {
        wide: '(prefers-reduced-motion: no-preference) and (min-width: 901px)',
        narrow: '(prefers-reduced-motion: no-preference) and (max-width: 900px)',
      },
      (context) => {
        const { wide } = context.conditions;
        const rails = gsap.utils.toArray('[data-rail]');
        const cleanups = [];
        rails.forEach((rail) => {
          const section = rail.closest('section') || rail;
          const title = section.querySelector('.process__title');
          let geometry = railGeometry(rail);
          // lê o valor que está na tela agora: quando a página pula (menu, link, refresh) a animação vai direto
          // ao ponto final sem avisar cada passo, e um valor guardado ficaria velho (pinos e nomes escondidos)
          const live = (name) => Number.parseFloat(gsap.getProperty(rail, name)) || 0;
          const update = () => {
            const track = live('--rail-track');
            const fill = live('--rail-progress');
            const laidUpTo = geometry.start + track * geometry.length;
            const lit = track >= 1 ? litStops(geometry.start + fill * geometry.length, geometry.centers) : 0;
            geometry.stops.forEach((stop, i) => {
              stop.classList.toggle('is-laid', geometry.centers[i] <= laidUpTo + 0.5);
              stop.classList.toggle('is-lit', i < lit);
            });
          };
          const remeasure = () => {
            geometry = railGeometry(rail);
            update();
          };
          rail.classList.add('is-filling', 'is-drawing'); // o CSS esconde pinos, nomes e textos até a vez deles
          update();

          // 1. o trilho se desenha; o título entra no fim
          const draw = gsap.timeline({
            scrollTrigger: {
              trigger: wide ? section : rail,
              start: 'top 85%',
              end: wide ? 'center center' : 'top 55%',
              scrub: 0.4,
              refreshPriority: 2, // medido antes do pin do verde, que começa logo depois
              invalidateOnRefresh: true,
              onRefresh: remeasure,
              onUpdate: update,
            },
          });
          draw.fromTo(
            rail,
            { '--rail-track': 0 },
            {
              '--rail-track': 1,
              duration: 1,
              ease: 'power1.inOut',
              onUpdate: update,
            },
          );
          if (title) draw.fromTo(title, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45 }, '-=0.15');

          // 2. o verde enche
          gsap.fromTo(
            rail,
            { '--rail-progress': 0 },
            {
              '--rail-progress': 1,
              ease: 'none',
              onUpdate: update, // acompanha o verde como ele aparece (com o atraso do scrub), não a rolagem crua
              scrollTrigger: wide
                ? {
                    trigger: section,
                    start: 'center center',
                    end: () => `+=${window.innerHeight * RAIL_PIN_SCREENS}`,
                    pin: true,
                    scrub: 0.6,
                    refreshPriority: 1, // o espaço do pin empurra o que vem abaixo: mede este antes dos outros
                    invalidateOnRefresh: true,
                    onRefresh: remeasure,
                    onUpdate: update,
                  }
                : {
                    trigger: rail,
                    start: 'top 55%',
                    end: 'bottom 45%',
                    scrub: 0.6,
                    onRefresh: remeasure,
                    onUpdate: update,
                  },
            },
          );
          ScrollTrigger.addEventListener('refresh', remeasure);
          cleanups.push(() => ScrollTrigger.removeEventListener('refresh', remeasure));
        });
        return () => {
          cleanups.forEach((done) => done());
          rails.forEach((rail) => {
            rail.classList.remove('is-filling', 'is-drawing');
            Array.from(rail.children).forEach((stop) => stop.classList.remove('is-lit', 'is-laid'));
          });
        };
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
