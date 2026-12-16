import { render, screen, within } from '@testing-library/react';
import { HeroPlaque } from './HeroPlaque';

const about = { company: 'Madia Consultoria', heroDescription: 'Sites e presença no Google.' };
const services = [
  { id: 'sites', title: 'Sites e Sistemas' },
  { id: 'nfc', title: 'Placas NFC' },
];
const reviews = { rating: 5, total: 2, profileUrl: 'https://g.example/perfil', items: [{ id: 'a' }, { id: 'b' }] };
const whatsapp = 'https://wa.me/5500000000000';

describe('HeroPlaque', () => {
  it('shows the headline and the company name', () => {
    render(<HeroPlaque about={about} services={services} reviews={reviews} whatsapp={whatsapp} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Seu negócio encontrado e lembrado.' })).toBeInTheDocument();
    expect(screen.getByText('Madia Consultoria')).toBeInTheDocument();
  });

  it('turns the NFC circle into the WhatsApp call', () => {
    render(<HeroPlaque about={about} services={services} reviews={reviews} whatsapp={whatsapp} />);
    expect(screen.getByRole('link', { name: 'Chamar a Madia no WhatsApp' })).toHaveAttribute('href', whatsapp);
  });

  it('lists every service in the directory plaque', () => {
    render(<HeroPlaque about={about} services={services} reviews={reviews} whatsapp={whatsapp} />);
    const directory = within(screen.getByRole('complementary', { name: 'O que a Madia faz' }));
    expect(directory.getByText('Sites e Sistemas')).toBeInTheDocument();
    expect(directory.getByText('Placas NFC')).toBeInTheDocument();
    expect(directory.getByText('Placas NFC').closest('a')).toHaveAttribute('href', '#servico-nfc');
  });

  it('shows the Google rating only when there are enough reviews', () => {
    const { rerender } = render(
      <HeroPlaque about={about} services={services} reviews={reviews} whatsapp={whatsapp} />
    );
    expect(screen.getByRole('link', { name: /Nota 5,0 de 5 no Google, 2 avaliações/ })).toHaveAttribute(
      'href',
      reviews.profileUrl
    );
    rerender(<HeroPlaque about={about} services={services} reviews={{ ...reviews, items: [] }} whatsapp={whatsapp} />);
    expect(screen.queryByRole('link', { name: /Nota/ })).toBeNull();
  });
});
