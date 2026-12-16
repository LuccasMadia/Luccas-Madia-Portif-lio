import { FaLinkedin, FaGithub, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { ContactForm } from './ContactForm';
import './Contact.css';

const CHANNELS = [
  { key: 'instagram', label: 'Instagram', Icon: FaInstagram },
  { key: 'linkedin', label: 'LinkedIn', Icon: FaLinkedin },
  { key: 'github', label: 'GitHub', Icon: FaGithub },
];

// A placa final: o formulário curto para quem quer ser chamado, o toque do WhatsApp para quem prefere
// chamar na hora e os outros canais.
export function Contact({ socials }) {
  // no computador o toque fica ao lado do texto; no celular (uma coluna) ele vai pro final, depois do formulário.
  // São dois links e o CSS mostra só um por vez (display: none tira o outro também do leitor de tela).
  const tap = (where) => (
    <a className={`contact__tap contact__tap--${where}`} href={socials.whatsapp} target="_blank" rel="noopener noreferrer">
      <span className="contact__tap-ring" aria-hidden="true">
        <FaWhatsapp className="contact__tap-icon" />
      </span>
      <span>Chamar no WhatsApp</span>
    </a>
  );

  return (
    <section id="contato" className="contact">
      <div className="contact__plaque acrylic acrylic--black" data-assemble>
        <div className="contact__main">
          <h2 className="section-title contact__title">Vamos conversar sobre o seu negócio</h2>
          <p className="contact__text">
            Deixe seus dados e o retorno vem com o próximo passo e, se fizer sentido, uma proposta de escopo.
          </p>

          {tap('side')}
        </div>

        <ContactForm whatsapp={socials.whatsapp} />

        {tap('end')}

        <ul className="contact__channels" aria-label="Outros canais">
          {CHANNELS.filter(({ key }) => socials[key]).map(({ key, label, Icon }) => (
            <li key={key}>
              <a href={socials[key]} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
