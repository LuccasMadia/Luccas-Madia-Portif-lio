// Regras da seção Clientes: o que aparece e como os valores são exibidos.

// abaixo disso o bloco de avaliações fica escondido, para não parecer vazio
export const MIN_REVIEWS = 2;

export const shouldShowReviews = (reviews) => reviews.items.length >= MIN_REVIEWS;

// quantas avaliações aparecem na seção: as mais recentes; o resto fica no perfil do Google
export const MAX_FEATURED_REVIEWS = 3;

export const featuredReviews = (reviews) =>
  [...reviews.items].sort((x, y) => y.date.localeCompare(x.date)).slice(0, MAX_FEATURED_REVIEWS);

export const shouldShowMedia = (media) => media.length > 0;

export const hasClientsContent = (media, reviews) =>
  shouldShowMedia(media) || shouldShowReviews(reviews);

const ratingFormat = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export const formatRating = (rating) => ratingFormat.format(rating);

const monthYearFormat = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' });

// 'YYYY-MM' montado no fuso local: new Date('2026-11') seria meia-noite UTC
// e viraria outubro no horário do Brasil
export const formatMonthYear = (yearMonth) => {
  const [year, month] = yearMonth.split('-').map(Number);
  return monthYearFormat.format(new Date(year, month - 1, 1));
};
