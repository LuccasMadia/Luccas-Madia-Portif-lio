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
  it('lights only the first stop before the rail starts filling', () => {
    expect(litStops(0, 5)).toBe(1);
  });

  it('lights a stop as the fill reaches it', () => {
    expect(litStops(0.24, 5)).toBe(1);
    expect(litStops(0.25, 5)).toBe(2);
    expect(litStops(0.5, 5)).toBe(3);
  });

  it('lights every stop at the end of the rail', () => {
    expect(litStops(1, 5)).toBe(5);
  });
});
