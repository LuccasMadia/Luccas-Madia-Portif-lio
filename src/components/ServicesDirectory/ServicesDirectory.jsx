import { useLayoutEffect, useRef } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Standoffs } from '../Acrylic/Acrylic';
import './ServicesDirectory.css';

gsap.registerPlugin(ScrollTrigger);

// Altura da tela (a partir do topo) em que a placa termina de subir e o texto aparece.
const BOARD_SETTLES_AT = '70%';

const askAbout = (whatsapp, title) =>
  `${whatsapp}?text=${encodeURIComponent(`Olá! Quero saber mais sobre ${title}.`)}`;

// Diretório de serviços: uma placa incolor larga, como o quadro de andares de um prédio.
// Cada linha leva direto a uma conversa no WhatsApp já com o assunto.
export function ServicesDirectory({ services, whatsapp }) {
  const sectionRef = useRef(null);

  // depois que as placas da hero se abrem: a placa sobe acompanhando a rolagem e assenta, os pinos encaixam
  // e, com ela parada, o texto aparece sozinho. Voltando a rolagem, tudo desfaz; quem reduz animações vê tudo parado.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const board = section.querySelector('.directory__board');
    const pins = board.querySelectorAll(':scope > .standoff');
    const texts = section.querySelectorAll('.directory__head > *');
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // o texto: só quando a placa assentou (o atraso cobre a suavização da rolagem); fica acima dela, ainda à vista
      const reveal = gsap.fromTo(
        texts,
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, delay: 0.3, stagger: 0.18, ease: 'power3.out', paused: true },
      );

      // a placa: do pé da tela até o topo dela chegar a 70% da altura (sobe pouco, para o texto acima ainda estar à vista).
      // O fim da subida é o que solta o texto; voltando acima dele, o texto some de novo.
      const rise = gsap.timeline({
        scrollTrigger: {
          // medido pela seção (que não se move) mais a distância da placa dentro dela: medir a própria placa
          // pegaria ela ainda deslocada pela animação e o texto chegaria atrasado
          trigger: section,
          start: () => `top+=${board.offsetTop} bottom`,
          end: () => `top+=${board.offsetTop} ${BOARD_SETTLES_AT}`,
          invalidateOnRefresh: true,
          scrub: 0.4,
          onLeave: () => reveal.play(),
          onEnterBack: () => reveal.reverse(),
          onRefresh: (self) => reveal.progress(self.progress === 1 ? 1 : 0), // página que abre já lá embaixo (link #servicos)
        },
      });
      rise.fromTo(board, { y: 90, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'power2.out' });
      if (pins.length) {
        rise.fromTo(pins, { scale: 0.3, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.3, stagger: 0.05 }, '-=0.25');
      }
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="servicos" className="directory">
      <div className="directory__inner">
        <header className="directory__head">
          <h2 className="section-title">O que eu faço pelo seu negócio</h2>
          <p className="directory__lead">
            Quatro serviços que se completam: ser encontrado, ser lembrado e trabalhar menos no repetitivo.
          </p>
        </header>

        <div className="directory__board acrylic acrylic--clear">
          <Standoffs />
          <ul className="directory__list">
            {services.map((service) => (
              <li key={service.id} id={`servico-${service.id}`} className="directory__row">
                <h3 className="directory__name">{service.title}</h3>
                <p className="directory__text">{service.description}</p>
                <a
                  className="directory__ask"
                  href={askAbout(whatsapp, service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Perguntar sobre ${service.title} no WhatsApp`}
                >
                  <span>Perguntar</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
