import { useLayoutEffect, useRef } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import logoMark from '../../assets/brand/logo-mark.png';
import { Standoffs } from '../Acrylic/Acrylic';
import { NfcMark } from '../Acrylic/NfcMark';
import { formatRating, shouldShowReviews } from '../Clients/clientsData';
import { Stars } from '../Stars/Stars';
import { scrollToSection } from '../../utils/scrollToSection';
import './HeroPlaque.css';

gsap.registerPlugin(ScrollTrigger);

// Que parte da rolagem da hero parada as placas levam para se abrir.
const HERO_OPENS_IN = 0.55;

// Primeira dobra: a placa de acrílico preto (que funciona: o círculo NFC chama no WhatsApp)
// e, sobreposta, a placa incolor com o diretório de serviços.
export function HeroPlaque({ about, services, reviews, whatsapp, ready = true }) {
  const showRating = shouldShowReviews(reviews);
  const sectionRef = useRef(null);

  // ao rolar, as placas se abrem como portas: a preta vai pra esquerda e a incolor pra direita.
  // No computador a hero fica parada (pin) enquanto isso: a página não parece descer, é a placa de serviços
  // que sobe por cima da parede. No celular a hero é mais alta que a tela, então só as placas se abrem.
  // Segue a rolagem (voltando, tudo fecha); quem reduz animações vê tudo parado.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const mm = gsap.matchMedia();
    mm.add(
      {
        still: '(prefers-reduced-motion: no-preference) and (min-width: 901px)',
        moving: '(prefers-reduced-motion: no-preference) and (max-width: 900px)',
      },
      (context) => {
        const open = { '--hero-open': 1, ease: 'none' };
        if (context.conditions.still) {
          // parada por uma tela inteira, sem empurrar o resto: a seção de serviços passa por cima dela.
          // As placas abrem na primeira parte; no resto a hero só espera, parada, a placa de serviços subir.
          gsap
            .timeline({
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: () => `+=${section.offsetHeight}`,
                pin: true,
                pinSpacing: false,
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            })
            .fromTo(section, { '--hero-open': 0 }, { ...open, duration: HERO_OPENS_IN })
            .to({}, { duration: 1 - HERO_OPENS_IN });
        } else {
          gsap.fromTo(section, { '--hero-open': 0 }, {
            ...open,
            scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.6 },
          });
        }
      },
    );
    return () => mm.revert();
  }, []);

  const goTo = (event, id) => {
    event.preventDefault();
    scrollToSection(id);
  };

  return (
    <section ref={sectionRef} id="sobre" className={`hero-plaque${ready ? ' hero-plaque--ready' : ''}`}>
      <div className="hero-plaque__wall">
        <article className="hero-plaque__main acrylic acrylic--black">
          <Standoffs />
          <header className="hero-plaque__brand">
            <img src={logoMark} alt="" className="hero-plaque__logo" />
            <span>{about.company}</span>
          </header>

          <h1 className="hero-plaque__title">Seu negócio encontrado e lembrado.</h1>
          <p className="hero-plaque__lead">{about.heroDescription}</p>

          <div className="hero-plaque__actions">
            <a
              className="hero-plaque__tap"
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chamar a Madia no WhatsApp"
            >
              <span className="hero-plaque__tap-ring" aria-hidden="true">
                <NfcMark className="hero-plaque__tap-icon" />
              </span>
              <span className="hero-plaque__tap-text">
                <strong>Toque para chamar</strong>
                <span>no WhatsApp</span>
              </span>
            </a>
            <a href="#projetos" className="btn btn--outline" onClick={(event) => goTo(event, 'projetos')}>
              Ver projetos
            </a>
          </div>
        </article>

        <aside className="hero-plaque__directory acrylic acrylic--clear" aria-label="O que a Madia faz">
          <Standoffs />
          <p className="hero-plaque__directory-title">O que eu faço</p>
          <ul>
            {services.map((service) => (
              <li key={service.id}>
                <a href={`#servico-${service.id}`} onClick={(event) => goTo(event, `servico-${service.id}`)}>
                  <span>{service.title}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          {showRating && (
            <a
              className="hero-plaque__rating"
              href={reviews.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Nota ${formatRating(reviews.rating)} de 5 no Google, ${reviews.total} avaliações`}
            >
              <strong>{formatRating(reviews.rating)}</strong>
              <Stars rating={reviews.rating} className="hero-plaque__stars" />
              <span>{reviews.total} avaliações no Google</span>
            </a>
          )}
        </aside>
      </div>
    </section>
  );
}
