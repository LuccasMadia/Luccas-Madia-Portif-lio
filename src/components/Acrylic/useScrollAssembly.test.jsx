import { render } from '@testing-library/react';
import { litStops, useScrollAssembly } from './useScrollAssembly';

function Page() {
  useScrollAssembly();
  return (
    <main>
      <h2 data-reveal>Título</h2>
      <div data-assemble className="acrylic">
        <span className="standoff" />
        placa
      </div>
    </main>
  );
}

function allowMotion() {
  const original = window.matchMedia;
  window.matchMedia = (query) => ({
    matches: query.includes('no-preference'),
    media: query,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  });
  return () => {
    window.matchMedia = original;
  };
}

describe('useScrollAssembly', () => {
  it('leaves everything in place for people who reduce motion', () => {
    const { container } = render(<Page />);
    expect(container.querySelector('[data-assemble]').style.visibility).toBe('');
    expect(container.querySelector('[data-reveal]').style.visibility).toBe('');
  });

  it('holds plaques and titles back until they are scrolled into view', () => {
    const restore = allowMotion();
    try {
      const { container } = render(<Page />);
      expect(container.querySelector('[data-assemble]').style.visibility).toBe('hidden');
      expect(container.querySelector('[data-reveal]').style.visibility).toBe('hidden');
    } finally {
      restore();
    }
  });

  it('puts everything back when the page goes away', () => {
    const restore = allowMotion();
    try {
      const { container, unmount } = render(<Page />);
      const plaque = container.querySelector('[data-assemble]');
      unmount();
      expect(plaque.style.visibility).toBe('');
      expect(plaque.style.opacity).toBe('');
    } finally {
      restore();
    }
  });
});

describe('litStops', () => {
  // centros dos pinos ao longo do trilho, como no computador: cada parada começa uma coluna
  const centers = [10, 310, 610, 910, 1210];

  it('lights only the first stop before the fill reaches the second pin', () => {
    expect(litStops(9, centers)).toBe(1);
    expect(litStops(300, centers)).toBe(1);
  });

  it('lights a stop when the tip of the fill reaches its pin', () => {
    expect(litStops(310, centers)).toBe(2);
    expect(litStops(909, centers)).toBe(3);
    expect(litStops(910, centers)).toBe(4);
  });

  it('lights every stop once the fill passes the last pin', () => {
    expect(litStops(1210, centers)).toBe(5);
    expect(litStops(1500, centers)).toBe(5);
  });
});
