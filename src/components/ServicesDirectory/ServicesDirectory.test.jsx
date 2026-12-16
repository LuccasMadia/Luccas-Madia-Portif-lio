import { render, screen } from '@testing-library/react';
import { ServicesDirectory } from './ServicesDirectory';

const services = [
  { id: 'sites', title: 'Sites e Sistemas', description: 'Sites sob medida.' },
  { id: 'nfc', title: 'Placas NFC', description: 'Avaliação com um toque.' },
];
const whatsapp = 'https://wa.me/5500000000000';

describe('ServicesDirectory', () => {
  it('is the #servicos section with a heading', () => {
    const { container } = render(<ServicesDirectory services={services} whatsapp={whatsapp} />);
    expect(container.querySelector('section#servicos')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'O que eu faço pelo seu negócio' })).toBeInTheDocument();
  });

  it('shows each service with its description', () => {
    render(<ServicesDirectory services={services} whatsapp={whatsapp} />);
    expect(screen.getByRole('heading', { level: 3, name: 'Sites e Sistemas' })).toBeInTheDocument();
    expect(screen.getByText('Avaliação com um toque.')).toBeInTheDocument();
    expect(document.getElementById('servico-nfc')).not.toBeNull();
  });

  it('lets the visitor ask about a specific service on WhatsApp', () => {
    render(<ServicesDirectory services={services} whatsapp={whatsapp} />);
    const link = screen.getByRole('link', { name: 'Perguntar sobre Placas NFC no WhatsApp' });
    expect(link.getAttribute('href')).toBe(`${whatsapp}?text=${encodeURIComponent('Olá! Quero saber mais sobre Placas NFC.')}`);
  });
});
