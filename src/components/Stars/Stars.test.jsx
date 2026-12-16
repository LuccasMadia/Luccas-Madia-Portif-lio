import { render } from '@testing-library/react';
import { Stars } from './Stars';

const count = (container, kind) => container.querySelectorAll(`[data-star="${kind}"]`).length;

describe('Stars', () => {
  it('draws five full stars for 5 and for 4.7 (rounded)', () => {
    const { container, rerender } = render(<Stars rating={5} />);
    expect(count(container, 'full')).toBe(5);
    rerender(<Stars rating={4.7} />);
    expect(count(container, 'full')).toBe(5);
  });

  it('draws four full and one empty star for 4.2', () => {
    const { container } = render(<Stars rating={4.2} />);
    expect(count(container, 'full')).toBe(4);
    expect(count(container, 'empty')).toBe(1);
  });

  it('is hidden from screen readers and uses drawn icons, not text glyphs', () => {
    const { container } = render(<Stars rating={5} />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
    expect(container.textContent).toBe('');
  });
});
