import { useId, useState } from 'react';
import { FiCheck } from 'react-icons/fi';
import { LEADS_URL, REVENUE_OPTIONS, formatPhone, sendLead, validateLead, whatsappWithMessage } from './leads';

const EMPTY = { company: '', name: '', phone: '', revenue: '' };

const FIELDS = [
  { key: 'company', label: 'Nome da empresa', autoComplete: 'organization' },
  { key: 'name', label: 'Seu nome', autoComplete: 'name' },
  { key: 'phone', label: 'Telefone para contato', autoComplete: 'tel', type: 'tel', inputMode: 'tel', placeholder: '(67) 91234-5678' },
];

// Quatro perguntas curtas. Os erros só aparecem depois da primeira tentativa de envio.
export function ContactForm({ whatsapp, endpoint = LEADS_URL }) {
  const id = useId();
  const [lead, setLead] = useState(EMPTY);
  const [trap, setTrap] = useState('');
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | opened | error

  const errors = tried ? validateLead(lead) : {};

  const update = (key) => (event) => {
    const value = key === 'phone' ? formatPhone(event.target.value) : event.target.value;
    setLead((current) => ({ ...current, [key]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setTried(true);
    const problems = validateLead(lead);
    if (Object.keys(problems).length) {
      event.currentTarget.querySelector(`[name="${Object.keys(problems)[0]}"]`)?.focus();
      return;
    }
    if (trap) {
      setStatus('sent'); // robô preencheu o campo escondido: finge que deu certo e não envia
      return;
    }
    if (!endpoint) {
      window.open(whatsappWithMessage(whatsapp, lead), '_blank', 'noopener,noreferrer');
      setStatus('opened');
      return;
    }
    setStatus('sending');
    try {
      await sendLead(lead, endpoint);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent' || status === 'opened') {
    return (
      <div className="contact-form contact-form--done" role="status">
        <span className="contact-form__check" aria-hidden="true">
          <FiCheck />
        </span>
        <p className="contact-form__done-title">
          {status === 'sent' ? `Recebido, ${lead.name.trim().split(' ')[0] || 'obrigado'}.` : 'Mensagem pronta no WhatsApp.'}
        </p>
        <p className="contact-form__done-text">
          {status === 'sent'
            ? 'O retorno vem pelo telefone que você informou.'
            : 'Se o WhatsApp não abriu, use o botão ao lado.'}
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate aria-label="Formulário de contato">
      {FIELDS.map(({ key, label, ...input }) => (
        <div className="contact-form__field" key={key}>
          <label htmlFor={`${id}-${key}`}>{label}</label>
          <input
            id={`${id}-${key}`}
            name={key}
            value={lead[key]}
            onChange={update(key)}
            required
            aria-invalid={errors[key] ? 'true' : undefined}
            aria-describedby={errors[key] ? `${id}-${key}-error` : undefined}
            {...input}
          />
          {errors[key] && (
            <p className="contact-form__error" id={`${id}-${key}-error`}>
              {errors[key]}
            </p>
          )}
        </div>
      ))}

      <div className="contact-form__field">
        <label htmlFor={`${id}-revenue`}>Faturamento médio da empresa</label>
        <select
          id={`${id}-revenue`}
          name="revenue"
          value={lead.revenue}
          onChange={update('revenue')}
          required
          aria-invalid={errors.revenue ? 'true' : undefined}
          aria-describedby={errors.revenue ? `${id}-revenue-error` : undefined}
          data-empty={lead.revenue ? undefined : 'true'}
        >
          <option value="" disabled>
            Escolha uma faixa
          </option>
          {REVENUE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.revenue && (
          <p className="contact-form__error" id={`${id}-revenue-error`}>
            {errors.revenue}
          </p>
        )}
      </div>

      {/* campo escondido de pessoas: só robôs preenchem */}
      <div className="contact-form__trap" aria-hidden="true">
        <label htmlFor={`${id}-site`}>Site</label>
        <input id={`${id}-site`} name="site" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>

      {status === 'error' && (
        <p className="contact-form__error contact-form__error--send" role="alert">
          Não deu para enviar agora. Tente de novo ou chame no WhatsApp.
        </p>
      )}

      <button type="submit" className="btn btn--primary contact-form__submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando…' : 'Enviar'}
      </button>
      <p className="contact-form__note">Seus dados servem só para responder a este contato.</p>
    </form>
  );
}
