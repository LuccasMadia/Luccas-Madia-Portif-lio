import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from './Header';

describe('Header', () => {
  it('renders a link for every nav section', () => {
    render(<Header name="Luccas Madia" />);

    ['Sobre', 'Serviços', 'Projetos', 'Contato'].forEach((label) => {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    });
  });

  it('shows the Clientes link only when the section has content', () => {
    const { rerender } = render(<Header name="Luccas Madia" />);
    expect(screen.queryByRole('link', { name: 'Clientes' })).toBeNull();

    rerender(<Header name="Luccas Madia" showClients />);
    expect(screen.getByRole('link', { name: 'Clientes' })).toHaveAttribute('href', '#clientes');
  });

  it('waits for the intro to leave before running its entrance', () => {
    const { container, rerender } = render(<Header name="Luccas Madia" ready={false} />);
    const header = container.querySelector('header');
    expect(header).toHaveClass('header--waiting');

    rerender(<Header name="Luccas Madia" ready />);
    expect(header).toHaveClass('header--enter');
    expect(header).not.toHaveClass('header--waiting');
  });

  it('toggles the mobile menu when the hamburger button is clicked', () => {
    render(<Header name="Luccas Madia" />);
    const toggle = screen.getByRole('button', { name: 'Abrir menu' });

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes the mobile menu when a nav link is clicked', () => {
    render(<Header name="Luccas Madia" />);
    const toggle = screen.getByRole('button', { name: 'Abrir menu' });

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(screen.getByRole('link', { name: 'Projetos' }));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows a WhatsApp call in the header when a number is given', () => {
    render(<Header name="Luccas Madia" whatsapp="https://wa.me/5500000000000" />);
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', 'https://wa.me/5500000000000');
  });

  it('leaves the WhatsApp call out without a number', () => {
    render(<Header name="Luccas Madia" />);
    expect(screen.queryByRole('link', { name: 'WhatsApp' })).toBeNull();
  });
});
