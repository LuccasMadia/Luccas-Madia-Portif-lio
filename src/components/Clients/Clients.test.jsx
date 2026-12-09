import { render, screen } from '@testing-library/react';
import { Clients } from './Clients';

const photo = { id: 'm1', type: 'photo', src: 'a.jpg', business: 'Rango do Bicho', service: 'Placa NFC' };
const review = (id) => ({ id, author: `Autor ${id}`, rating: 5, text: 'Bom', date: '2026-11' });
const reviewsWith = (n) => ({
  rating: 5,
  total: n,
  profileUrl: 'https://share.google/y5GVilCadsr4iO1fs',
  writeReviewUrl: 'https://g.page/r/CdRYSnNP5nGoEBM/review',
  items: Array.from({ length: n }, (_, i) => review(`r${i}`)),
});

describe('Clients', () => {
  it('renders nothing when there is no media and too few reviews', () => {
    const { container } = render(<Clients media={[]} reviews={reviewsWith(2)} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('shows the media grid but hides reviews below the minimum', () => {
    const { container } = render(<Clients media={[photo]} reviews={reviewsWith(2)} />);
    expect(container.querySelector('section#clientes')).not.toBeNull();
    expect(screen.getByRole('heading', { name: 'Quem já trabalha comigo' })).toBeInTheDocument();
    expect(screen.getByText('Rango do Bicho')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Deixe sua avaliação' })).toBeNull();
  });

  it('shows only the reviews block when there is no media', () => {
    render(<Clients media={[]} reviews={reviewsWith(3)} />);
    expect(screen.getByRole('link', { name: 'Deixe sua avaliação' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Assistir depoimento/ })).toBeNull();
    expect(screen.queryByRole('list', { name: 'Fotos e depoimentos' })).toBeNull();
  });
});
