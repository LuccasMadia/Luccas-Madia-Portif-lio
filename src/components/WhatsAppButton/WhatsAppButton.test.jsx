import { act, render, screen } from '@testing-library/react';
import { WhatsAppButton } from './WhatsAppButton';

describe('WhatsAppButton', () => {
  let callback;
  beforeEach(() => {
    window.IntersectionObserver = class {
      constructor(cb) {
        callback = cb;
      }
      observe() {}
      disconnect() {}
    };
  });
  afterEach(() => {
    delete window.IntersectionObserver;
  });

  it('links to WhatsApp', () => {
    render(<WhatsAppButton href="https://wa.me/1" />);
    expect(screen.getByRole('link', { name: 'Conversar no WhatsApp' })).toHaveAttribute('href', 'https://wa.me/1');
  });

  it('steps aside while a plaque with its own WhatsApp tap is on screen', () => {
    document.body.innerHTML = '<section id="sobre"></section>';
    render(<WhatsAppButton href="https://wa.me/1" />);
    const link = screen.getByRole('link', { name: 'Conversar no WhatsApp' });
    act(() => callback([{ target: document.getElementById('sobre'), isIntersecting: true }]));
    expect(link).toHaveClass('whatsapp-button--hidden');
    act(() => callback([{ target: document.getElementById('sobre'), isIntersecting: false }]));
    expect(link).not.toHaveClass('whatsapp-button--hidden');
  });
});
