import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppButton.css';

// placas que já têm o toque do WhatsApp: enquanto qualquer parte delas está na tela, o botão flutuante
// sai da frente (no celular a placa de contato é mais alta que a tela e o botão cobria o formulário)
const PLAQUES_WITH_TAP = ['sobre', 'contato'];

export function WhatsAppButton({ href }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof window.IntersectionObserver !== 'function') return undefined;
    const visible = new Set();
    const observer = new window.IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      setHidden(visible.size > 0);
    }, { threshold: 0 });
    PLAQUES_WITH_TAP.map((id) => document.getElementById(id)).filter(Boolean).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-button${hidden ? ' whatsapp-button--hidden' : ''}`}
      aria-label="Conversar no WhatsApp"
      tabIndex={hidden ? -1 : undefined}
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}
