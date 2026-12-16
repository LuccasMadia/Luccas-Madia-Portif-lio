import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectsSwap } from './ProjectsSwap';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const PREVIEW_LIMIT = 5;

// Chegando nos projetos, a "entrega": a linha do tempo sai pela esquerda e os projetos entram pela direita
// (o título, a pilha de cartões chegando inclinada e por fim os detalhes). Segue a rolagem; voltando, desfaz.
// Anima só os invólucros: os cartões já são animados pelo CardSwap e a linha do tempo tem o pin dela.
function useDeliveryTransition(sectionRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const process = document.querySelector('#processo .process__inner');
    const heading = section.querySelector('.projects__heading');
    const visual = section.querySelector('.projects-swap__visual');
    const info = section.querySelector('.projects-swap__info');
    const mm = gsap.matchMedia();
    mm.add(
      {
        wide: '(prefers-reduced-motion: no-preference) and (min-width: 901px)',
        narrow: '(prefers-reduced-motion: no-preference) and (max-width: 900px)',
      },
      (context) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 15%', scrub: 0.5 },
        });
        if (context.conditions.wide) {
          if (process) tl.to(process, { xPercent: -35, autoAlpha: 0, duration: 1, ease: 'power1.in' }, 0);
          if (heading) tl.fromTo(heading, { x: 120, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6 }, 0.2);
          if (visual) {
            tl.fromTo(visual, { x: '60vw', rotate: 6 }, { x: 0, rotate: 0, duration: 1, ease: 'power2.out' }, 0.1);
          }
          if (info) tl.fromTo(info, { x: 80, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5 }, 0.7);
          return;
        }
        // no celular a tela é estreita demais para coisas entrando pelos lados (cortariam na borda):
        // a pilha de projetos sobe girando de leve e o título só aparece, sem a linha do tempo sair de lado
        if (heading) tl.fromTo(heading, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.15);
        if (visual) {
          tl.fromTo(visual, { y: 80, rotate: 4, autoAlpha: 0 }, { y: 0, rotate: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0.3);
        }
      },
    );
    return () => mm.revert();
  }, [sectionRef]);
}

export function Projects({ projects }) {
  const previewProjects = projects.slice(0, PREVIEW_LIMIT);
  const sectionRef = useRef(null);
  // no celular o aviso mostra só a primeira linha, com "Ver mais" para abrir o resto
  const [noteOpen, setNoteOpen] = useState(false);
  useDeliveryTransition(sectionRef);

  return (
    <section ref={sectionRef} id="projetos" className="projects">
      <div className="projects__heading">
        <div>
          <h2 className="section-title">Projetos</h2>
        </div>
        <a href="/projetos" className="btn btn--outline">
          Ver mais projetos
        </a>
      </div>
      <ProjectsSwap projects={previewProjects} />
      <div className={`projects__note-wrap${noteOpen ? ' projects__note-wrap--open' : ''}`} data-reveal>
        <p className="projects__note" id="projetos-aviso">
          Alguns projetos não estão listados aqui por serem sistemas internos de empresas (como controle de
          agendamento de exames, controle de férias, entre outros) que lidam com informações sensíveis e por isso
          não podem ser exibidos publicamente.
        </p>
        <button
          type="button"
          className="projects__note-toggle"
          aria-expanded={noteOpen}
          aria-controls="projetos-aviso"
          onClick={() => setNoteOpen((open) => !open)}
        >
          {noteOpen ? 'Ver menos' : 'Ver mais'}
        </button>
      </div>
    </section>
  );
}
