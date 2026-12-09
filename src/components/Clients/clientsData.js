// Regras da seção Clientes: o que aparece e como os valores são exibidos.

// abaixo disso o bloco de avaliações fica escondido, para não parecer vazio
export const MIN_REVIEWS = 3;

export const shouldShowReviews = (reviews) => reviews.items.length >= MIN_REVIEWS;

export const shouldShowMedia = (media) => media.length > 0;

export const hasClientsContent = (media, reviews) =>
  shouldShowMedia(media) || shouldShowReviews(reviews);

const ratingFormat = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export const formatRating = (rating) => ratingFormat.format(rating);

export const renderStars = (rating) => {
  const full = Math.max(0, Math.min(5, Math.round(rating)));
  return '★'.repeat(full) + '☆'.repeat(5 - full);
};

const monthYearFormat = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' });

// 'YYYY-MM' montado no fuso local: new Date('2026-11') seria meia-noite UTC
// e viraria outubro no horário do Brasil
export const formatMonthYear = (yearMonth) => {
  const [year, month] = yearMonth.split('-').map(Number);
  return monthYearFormat.format(new Date(year, month - 1, 1));
};
