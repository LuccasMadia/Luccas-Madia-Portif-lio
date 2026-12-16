import { render, screen, within } from '@testing-library/react';
import { ProcessRail, PROCESS_STEPS } from './ProcessRail';

describe('ProcessRail', () => {
  it('shows the steps in order, from the first message to the delivery', () => {
    render(<ProcessRail />);
    const items = within(screen.getByRole('list', { name: 'Etapas do trabalho' })).getAllByRole('listitem');
    expect(items).toHaveLength(PROCESS_STEPS.length);
    expect(items[0]).toHaveTextContent('Conversa');
    expect(items[1]).toHaveTextContent('Proposta de escopo');
    expect(items[2]).toHaveTextContent('Aprovação');
    expect(items[3]).toHaveTextContent('Implementação');
    expect(items[4]).toHaveTextContent('Entrega em fases');
  });

  it('has its own heading', () => {
    render(<ProcessRail />);
    expect(screen.getByRole('heading', { level: 2, name: 'Como funciona depois que você chama' })).toBeInTheDocument();
  });
});
