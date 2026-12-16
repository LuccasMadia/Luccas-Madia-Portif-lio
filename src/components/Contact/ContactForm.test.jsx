import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactForm } from './ContactForm';

const fill = async (user) => {
  await user.type(screen.getByLabelText('Nome da empresa'), 'Sorveteria Gelato');
  await user.type(screen.getByLabelText('Seu nome'), 'Ana Lima');
  await user.type(screen.getByLabelText('Telefone para contato'), '67999887766');
  await user.selectOptions(screen.getByLabelText('Faturamento médio da empresa'), 'De R$ 10 mil a R$ 30 mil por mês');
};

describe('ContactForm', () => {
  afterEach(() => vi.restoreAllMocks());

  it('asks the four questions and masks the phone', async () => {
    const user = userEvent.setup();
    render(<ContactForm whatsapp="https://wa.me/5500000000000" endpoint="https://example.test/leads" />);
    await user.type(screen.getByLabelText('Telefone para contato'), '67999887766');
    expect(screen.getByLabelText('Telefone para contato')).toHaveValue('(67) 99988-7766');
    expect(screen.getByLabelText('Nome da empresa')).toBeInTheDocument();
    expect(screen.getByLabelText('Seu nome')).toBeInTheDocument();
    expect(screen.getByLabelText('Faturamento médio da empresa')).toBeInTheDocument();
  });

  it('shows what is missing instead of sending', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({});
    render(<ContactForm whatsapp="https://wa.me/5500000000000" endpoint="https://example.test/leads" />);
    await user.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(screen.getByText('Informe o nome da empresa.')).toBeInTheDocument();
    expect(screen.getByLabelText('Nome da empresa')).toHaveFocus();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('sends the answers to the spreadsheet and confirms', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({});
    render(<ContactForm whatsapp="https://wa.me/5500000000000" endpoint="https://example.test/leads" />);
    await fill(user);
    await user.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, options] = fetchSpy.mock.calls[0];
    expect(url).toBe('https://example.test/leads');
    expect(options.body.get('empresa')).toBe('Sorveteria Gelato');
    expect(options.body.get('telefone')).toBe('(67) 99988-7766');
    expect(await screen.findByRole('status')).toHaveTextContent('Recebido, Ana.');
  });

  it('offers to try again when the request fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    render(<ContactForm whatsapp="https://wa.me/5500000000000" endpoint="https://example.test/leads" />);
    await fill(user);
    await user.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Não deu para enviar agora');
    expect(screen.getByRole('button', { name: 'Enviar' })).toBeEnabled();
  });

  it('opens WhatsApp with the answers when no spreadsheet is configured', async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, 'open').mockReturnValue(null);
    render(<ContactForm whatsapp="https://wa.me/5500000000000" endpoint="" />);
    await fill(user);
    await user.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(openSpy.mock.calls[0][0]).toContain('https://wa.me/5500000000000?text=');
    expect(screen.getByRole('status')).toHaveTextContent('Mensagem pronta no WhatsApp.');
  });
});
