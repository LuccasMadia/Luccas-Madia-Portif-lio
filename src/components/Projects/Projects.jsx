import { useLayoutEffect, useRef } from 'react';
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
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 15%', scrub: 0.5 },
      });
      if (process) tl.to(process, { xPercent: -35, autoAlpha: 0, duration: 1, ease: 'power1.in' }, 0);
      if (heading) tl.fromTo(heading, { x: 120, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6 }, 0.2);
      if (visual) {
        tl.fromTo(visual, { x: '60vw', rotate: 6 }, { x: 0, rotate: 0, duration: 1, ease: 'power2.out' }, 0.1);
      }
      if (info) tl.fromTo(info, { x: 80, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5 }, 0.7);
    });
    return () => mm.revert();
  }, [sectionRef]);
}

export function Projects({ projects }) {
  const previewProjects = projects.slice(0, PREVIEW_LIMIT);
  const sectionRef = useRef(null);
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
      <p className="projects__note" data-reveal>
        Alguns projetos não estão listados aqui por serem sistemas internos de empresas (como controle de
        agendamento de exames, controle de férias, entre outros) que lidam com informações sensíveis e por isso
        não podem ser exibidos publicamente.
      </p>
    </section>
  );
}
