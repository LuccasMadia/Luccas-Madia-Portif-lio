import { useEffect, useState } from 'react';

// linha de leitura: a seção ativa é a última cujo topo já passou de 40% da altura da tela
const READING_LINE = 0.4;

// Qual seção o visitante está lendo, pela posição da rolagem. Funciona com as partes presas na tela
// (a abertura e a linha do tempo ficam paradas enquanto a página anda) porque mede o topo de cada seção
// a cada quadro, em vez de esperar uma seção "entrar" na tela.
export function activeSectionAt(sectionIds, { line, atBottom }) {
  const present = sectionIds.filter((id) => document.getElementById(id));
  if (present.length === 0) return sectionIds[0] ?? null;
  if (atBottom) return present[present.length - 1];
  let current = present[0];
  present.forEach((id) => {
    if (document.getElementById(id).getBoundingClientRect().top <= line) current = id;
  });
  return current;
}

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? null);
  const key = sectionIds.join(',');

  useEffect(() => {
    const ids = key ? key.split(',') : [];
    let frame = 0;

    const measure = () => {
      frame = 0;
      const root = document.documentElement;
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 2;
      setActiveId(activeSectionAt(ids, { line: window.innerHeight * READING_LINE, atBottom }));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [key]);

  return activeId;
}
