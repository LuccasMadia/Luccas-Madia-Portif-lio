import { useEffect, useRef, useState } from 'react';
import './WelcomeIntro.css';
import { FiChevronRight } from 'react-icons/fi';
import logoMark from '../../assets/brand/logo-mark.png';

const WRITE_MS = 2800;
const BRAND_DELAY_MS = 2300; // a marca entra quando o "Bem-vindo" está quase terminando
const BRAND_MS = 900;
const HOLD_MS = 1100;
const FADE_MS = 700;
const FONT_WAIT_MS = 1500;
// mesma curva da escrita no computador: começa devagar, corre no meio e assenta no fim
const PEN_SPLINE = '0.45 0.05 0.35 1';
const PEN_LENGTH = 620;

// Vale só para este carregamento: recarregar a página zera e a abertura volta;
// navegar entre Home e /projetos não repete.
let seenThisLoad = false;

export function resetIntroForTests() {
  seenThisLoad = false;
}

function prefersReducedMotion() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Tela de abertura: "Bem-vindo" escrito à mão no centro e, logo abaixo, o logo com "à Madia Consultoria";
// depois some de vez e libera o site.
// Aparece a cada carregamento da página, um clique pula e quem reduz animações não vê.
export function shouldShowIntro() {
  return !seenThisLoad && !prefersReducedMotion();
}

// onLeave: a abertura começou a sumir (o site já pode entrar por baixo); onDone: sumiu de vez.
export function WelcomeIntro({ onLeave, onDone }) {
  const [writing, setWriting] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const sweepRef = useRef(null);
  const penRef = useRef(null);

  useEffect(() => {
    seenThisLoad = true;
    document.body.style.overflow = 'hidden';
    // só começa a escrever com a Great Vibes carregada, senão a palavra aparece em outra letra
    let active = true;
    const start = () => active && setWriting(true);
    const fallback = setTimeout(start, FONT_WAIT_MS);
    document.fonts?.load("140px 'Great Vibes'").then(start, start);
    return () => {
      active = false;
      clearTimeout(fallback);
      document.body.style.overflow = '';
    };
  }, []);

  // a escrita é animação do próprio SVG (SMIL), não CSS: o Safari do iPhone não redesenha animação de CSS
  // dentro de <mask>, e a palavra aparecia de uma vez em vez de ser escrita
  useEffect(() => {
    if (!writing) return undefined;
    sweepRef.current?.beginElement?.();
    penRef.current?.beginElement?.();
    const leaveTimer = setTimeout(() => setLeaving(true), BRAND_DELAY_MS + BRAND_MS + HOLD_MS);
    return () => clearTimeout(leaveTimer);
  }, [writing]);

  useEffect(() => {
    if (!leaving) return undefined;
    onLeave?.();
    const doneTimer = setTimeout(onDone, FADE_MS);
    return () => clearTimeout(doneTimer);
  }, [leaving, onLeave, onDone]);

  return (
    <div
      className={`welcome-intro${writing ? ' welcome-intro--writing' : ''}${leaving ? ' welcome-intro--leaving' : ''}`}
      style={{
        '--fade-ms': `${FADE_MS}ms`,
        '--brand-delay': `${BRAND_DELAY_MS}ms`,
        '--brand-ms': `${BRAND_MS}ms`,
      }}
      role="presentation"
      onClick={() => setLeaving(true)}
    >
      <svg className="welcome-intro__word" viewBox="0 0 640 200" role="img" aria-label="Bem-vindo">
        <defs>
          <linearGradient id="welcome-intro-edge" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.96" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id="welcome-intro-sweep">
            <rect x="-680" y="-40" width="680" height="280" fill="url(#welcome-intro-edge)">
              <animate
                ref={sweepRef}
                attributeName="x"
                from="-680"
                to="0"
                dur={`${WRITE_MS}ms`}
                begin="indefinite"
                fill="freeze"
                calcMode="spline"
                keyTimes="0;1"
                keySplines={PEN_SPLINE}
              />
            </rect>
          </mask>
          {/* a "caneta": traço grosso que percorre o desenho das letras e revela o preenchimento */}
          <mask id="welcome-intro-pen">
            <g mask="url(#welcome-intro-sweep)">
              {/* a caneta anda um pouco à frente da varredura: o contorno longo do "B" não revela pedaços soltos */}
              <text
                className="welcome-intro__pen"
                x="320"
                y="140"
                textAnchor="middle"
                strokeDasharray={PEN_LENGTH}
                strokeDashoffset={PEN_LENGTH}
              >
                Bem-vindo
                <animate
                  ref={penRef}
                  attributeName="stroke-dashoffset"
                  from={PEN_LENGTH}
                  to="0"
                  dur={`${Math.round(WRITE_MS * 0.8)}ms`}
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keyTimes="0;1"
                  keySplines={PEN_SPLINE}
                />
              </text>
            </g>
          </mask>
        </defs>
        <text className="welcome-intro__ink" x="320" y="140" textAnchor="middle" mask="url(#welcome-intro-pen)">
          Bem-vindo
        </text>
      </svg>

      <div className="welcome-intro__brand" aria-label="à Madia Consultoria">
        <img className="welcome-intro__logo" src={logoMark} alt="" />
        <span className="welcome-intro__name">
          <span className="welcome-intro__a">à</span> Madia Consultoria
        </span>
      </div>

      {/* discreto, no canto: para quem já viu a abertura (clicar em qualquer lugar também pula) */}
      <button
        type="button"
        className="welcome-intro__skip"
        onClick={(event) => {
          event.stopPropagation();
          setLeaving(true);
        }}
      >
        Pular
        <FiChevronRight aria-hidden="true" />
      </button>
    </div>
  );
}
