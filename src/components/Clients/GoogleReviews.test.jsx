import { render, screen, within } from '@testing-library/react';
import { GoogleReviews } from './GoogleReviews';

const reviews = {
  rating: 4.7,
  total: 12,
  profileUrl: 'https://share.google/y5GVilCadsr4iO1fs',
  writeReviewUrl: 'https://g.page/r/CdRYSnNP5nGoEBM/review',
  items: [
    { id: 'r1', author: 'Mariana S.', rating: 5, text: 'Ótimo atendimento.', date: '2026-11' },
    { id: 'r2', author: 'Adriana C.', rating: 5, text: 'Acabou a planilha.', date: '2026-10' },
    { id: 'r3', author: 'Rafael T.', rating: 4, text: 'Entregou antes do prazo.', date: '2026-10' },
  ],
};

describe('GoogleReviews', () => {
  it('shows the rating summary', () => {
    render(<GoogleReviews reviews={reviews} />);
    expect(screen.getByText('4,7')).toBeInTheDocument();
    expect(screen.getByText('12 avaliações no Google')).toBeInTheDocument();
    expect(screen.getByLabelText('Nota 4,7 de 5')).toBeInTheDocument();
  });

  it('links to the Google profile and to the review form in a new tab', () => {
    render(<GoogleReviews reviews={reviews} />);
    const write = screen.getByRole('link', { name: 'Deixe sua avaliação' });
    expect(write).toHaveAttribute('href', 'https://g.page/r/CdRYSnNP5nGoEBM/review');
    expect(write).toHaveAttribute('target', '_blank');
    const profile = screen.getByRole('link', { name: 'Ver no Google' });
    expect(profile).toHaveAttribute('href', 'https://share.google/y5GVilCadsr4iO1fs');
    expect(profile).toHaveAttribute('target', '_blank');
  });

  it('shows the most recent reviews as quotes with author and month, without repeating them', () => {
    render(<GoogleReviews reviews={reviews} />);
    const list = screen.getByRole('list', { name: 'Avaliações de clientes no Google' });
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(3);
    ['Mariana S.', 'Adriana C.', 'Rafael T.'].forEach((author) => {
      expect(within(list).getAllByText(author)).toHaveLength(1);
    });
    expect(within(items[0]).getByText('novembro de 2026')).toBeInTheDocument();
    expect(within(items[0]).getByText('“Ótimo atendimento.”')).toBeInTheDocument();
  });
});
