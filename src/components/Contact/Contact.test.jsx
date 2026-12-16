import { render, screen } from '@testing-library/react';
import { Contact } from './Contact';

const socials = {
  whatsapp: 'https://wa.me/5500000000000',
  linkedin: 'https://linkedin.com/in/test',
  github: 'https://github.com/test',
  instagram: 'https://instagram.com/test',
};

describe('Contact', () => {
  it('is the closing plaque with the WhatsApp tap', () => {
    render(<Contact socials={socials} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Vamos conversar sobre o seu negócio' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Chamar no WhatsApp' })).toHaveAttribute('href', socials.whatsapp);
  });

  it('renders a link for each social channel with the correct href', () => {
    render(<Contact socials={socials} />);

    expect(screen.getByRole('link', { name: /LinkedIn/i })).toHaveAttribute('href', socials.linkedin);
    expect(screen.getByRole('link', { name: /GitHub/i })).toHaveAttribute('href', socials.github);
    expect(screen.getByRole('link', { name: /Instagram/i })).toHaveAttribute('href', socials.instagram);
  });
});
