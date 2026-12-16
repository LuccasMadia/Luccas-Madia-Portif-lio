import './ProcessRail.css';

export const PROCESS_STEPS = [
  { id: 'conversa', title: 'Conversa', text: 'Você me chama no WhatsApp e conta o que precisa.' },
  { id: 'escopo', title: 'Proposta de escopo', text: 'Você recebe por escrito o que vai ser feito.' },
  { id: 'aprovacao', title: 'Aprovação', text: 'Nada começa antes do seu ok.' },
  { id: 'implementacao', title: 'Implementação', text: 'O trabalho é feito e você acompanha.' },
  { id: 'entrega', title: 'Entrega em fases', text: 'Cada parte é entregue e conferida antes da próxima.' },
];

// Trilho de inox com as paradas do processo; a ordem do trilho é a ordem do trabalho.
export function ProcessRail() {
  return (
    <section id="processo" className="process" aria-labelledby="processo-titulo" data-stack-join>
      <div className="process__inner">
        <h2 id="processo-titulo" className="section-title process__title" data-reveal>
          Como funciona depois que você chama
        </h2>
        <ol className="process__rail" aria-label="Etapas do trabalho" data-rail>
          {PROCESS_STEPS.map((step) => (
            <li key={step.id} className="process__stop">
              <span className="process__pin" aria-hidden="true" />
              <h3 className="process__name">{step.title}</h3>
              <p className="process__text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
