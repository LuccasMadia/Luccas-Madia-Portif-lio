import { act, fireEvent, render, screen } from '@testing-library/react';
import { WelcomeIntro, shouldShowIntro, resetIntroForTests } from './WelcomeIntro';

describe('WelcomeIntro', () => {
  beforeEach(() => {
    sessionStorage.clear();
    resetIntroForTests();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.style.overflow = '';
  });

  it('writes "Bem-vindo" with the Madia Consultoria brand, then fades out and finishes on its own', () => {
    const onLeave = vi.fn();
    const onDone = vi.fn();
    render(<WelcomeIntro onLeave={onLeave} onDone={onDone} />);

    expect(screen.getByRole('img', { name: 'Bem-vindo' })).toBeInTheDocument();
    expect(screen.getByLabelText('à Madia Consultoria')).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');

    act(() => vi.advanceTimersByTime(1500)); // espera a fonte (jsdom não carrega fontes)
    act(() => vi.advanceTimersByTime(4299));
    expect(onLeave).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1)); // 2300 + 900 + 1100: escreve, a marca entra e fica um pouco
    expect(onLeave).toHaveBeenCalledTimes(1);
    expect(onDone).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(700));
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('a click skips straight to the fade', () => {
    const onDone = vi.fn();
    const { container } = render(<WelcomeIntro onDone={onDone} />);

    fireEvent.click(container.firstChild);
    expect(container.firstChild).toHaveClass('welcome-intro--leaving');
    act(() => vi.advanceTimersByTime(700));
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('has a Pular button that skips to the fade', () => {
    const onDone = vi.fn();
    const { container } = render(<WelcomeIntro onDone={onDone} />);

    fireEvent.click(screen.getByRole('button', { name: 'Pular' }));
    expect(container.firstChild).toHaveClass('welcome-intro--leaving');
    act(() => vi.advanceTimersByTime(700));
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('shows again on every page load, even after being seen', () => {
    sessionStorage.setItem('madia.introSeen', '1'); // visita antiga ainda marcada
    expect(shouldShowIntro()).toBe(true);
  });

  it('does not replay when navigating inside the site in the same load', () => {
    render(<WelcomeIntro onDone={() => {}} />);
    expect(shouldShowIntro()).toBe(false);
  });

  it('is skipped for people who reduce motion', () => {
    const original = window.matchMedia;
    window.matchMedia = (query) => ({ matches: query === '(prefers-reduced-motion: reduce)', media: query, addEventListener() {}, removeEventListener() {} });
    try {
      expect(shouldShowIntro()).toBe(false);
    } finally {
      window.matchMedia = original;
    }
  });
});
