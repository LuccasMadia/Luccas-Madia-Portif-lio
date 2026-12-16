import { renderHook, act } from '@testing-library/react';
import { activeSectionAt, useActiveSection } from './useActiveSection';

// posiciona o topo de cada seção na tela (getBoundingClientRect do jsdom devolve tudo zero)
const placeSections = (tops) => {
  document.body.innerHTML = Object.keys(tops)
    .map((id) => `<section id="${id}"></section>`)
    .join('');
  Object.entries(tops).forEach(([id, top]) => {
    document.getElementById(id).getBoundingClientRect = () => ({ top });
  });
};

describe('activeSectionAt', () => {
  it('picks the last section whose top passed the reading line', () => {
    placeSections({ inicio: -900, servicos: -100, processo: 250, projetos: 1200 });
    expect(activeSectionAt(['inicio', 'servicos', 'processo', 'projetos'], { line: 300, atBottom: false })).toBe(
      'processo'
    );
  });

  it('stays on the first section before any other reaches the line', () => {
    placeSections({ inicio: 0, servicos: 700 });
    expect(activeSectionAt(['inicio', 'servicos'], { line: 300, atBottom: false })).toBe('inicio');
  });

  it('marks the last section at the end of the page, even if it is short', () => {
    placeSections({ inicio: -3000, projetos: -200, contato: 500 });
    expect(activeSectionAt(['inicio', 'projetos', 'contato'], { line: 300, atBottom: true })).toBe('contato');
  });

  it('ignores sections missing from the page', () => {
    placeSections({ inicio: -500, contato: 100 });
    expect(activeSectionAt(['inicio', 'clientes', 'contato'], { line: 300, atBottom: false })).toBe('contato');
  });
});

describe('useActiveSection', () => {
  it('follows the scroll', () => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      callback(0);
      return 0;
    });
    placeSections({ inicio: 0, projetos: 900 });
    const { result } = renderHook(() => useActiveSection(['inicio', 'projetos']));
    expect(result.current).toBe('inicio');

    document.getElementById('projetos').getBoundingClientRect = () => ({ top: 100 });
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    expect(result.current).toBe('projetos');
    vi.restoreAllMocks();
  });
});
