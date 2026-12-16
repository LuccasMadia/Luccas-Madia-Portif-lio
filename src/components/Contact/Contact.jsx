import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import { Standoffs } from '../Acrylic/Acrylic';
import { NfcMark } from '../Acrylic/NfcMark';
import './Contact.css';

const CHANNELS = [
  { key: 'instagram', label: 'Instagram', Icon: FaInstagram },
  { key: 'linkedin', label: 'LinkedIn', Icon: FaLinkedin },
  { key: 'github', label: 'GitHub', Icon: FaGithub },
];

// A placa final: repete o toque do começo e reúne os outros canais.
export function Contact({ socials }) {
  return (
    <section id="contato" className="contact">
      <div className="contact__plaque acrylic acrylic--black" data-assemble>
        <Standoffs />
        <div className="contact__main">
          <h2 className="section-title contact__title">Vamos conversar sobre o seu negócio</h2>
          <p className="contact__text">
            Conta o que você precisa. A resposta vem com o próximo passo e, se fizer sentido, uma proposta de escopo.
          </p>
        </div>

        <a className="contact__tap" href={socials.whatsapp} target="_blank" rel="noopener noreferrer">
          <span className="contact__tap-ring" aria-hidden="true">
            <NfcMark className="contact__tap-icon" />
          </span>
          <span>Chamar no WhatsApp</span>
        </a>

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
