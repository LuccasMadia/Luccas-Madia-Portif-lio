import {
  MIN_REVIEWS,
  shouldShowReviews,
  shouldShowMedia,
  hasClientsContent,
  formatRating,
  renderStars,
  formatMonthYear,
} from './clientsData';

const review = (id) => ({ id, author: 'A', rating: 5, text: 't', date: '2026-11' });
const reviewsWith = (n) => ({ items: Array.from({ length: n }, (_, i) => review(`r${i}`)) });
const photo = { id: 'm1', type: 'photo', src: 'x.jpg', business: 'B', service: 'S' };

describe('clientsData', () => {
  it('requires at least 2 reviews to show the reviews block', () => {
    expect(MIN_REVIEWS).toBe(2);
    expect(shouldShowReviews(reviewsWith(1))).toBe(false);
    expect(shouldShowReviews(reviewsWith(2))).toBe(true);
  });

  it('shows the media block only with at least one item', () => {
    expect(shouldShowMedia([])).toBe(false);
    expect(shouldShowMedia([photo])).toBe(true);
  });

  it('has content when either block would show', () => {
    expect(hasClientsContent([], reviewsWith(0))).toBe(false);
    expect(hasClientsContent([], reviewsWith(1))).toBe(false);
    expect(hasClientsContent([photo], reviewsWith(0))).toBe(true);
    expect(hasClientsContent([], reviewsWith(2))).toBe(true);
  });

  it('formats the rating with a decimal comma', () => {
    expect(formatRating(5)).toBe('5,0');
    expect(formatRating(4.7)).toBe('4,7');
  });

  it('renders rounded stars out of five', () => {
    expect(renderStars(5)).toBe('★★★★★');
    expect(renderStars(4.7)).toBe('★★★★★');
    expect(renderStars(4.2)).toBe('★★★★☆');
  });

  it('formats YYYY-MM as month and year in Portuguese regardless of timezone', () => {
    expect(formatMonthYear('2026-11')).toBe('novembro de 2026');
    expect(formatMonthYear('2026-01')).toBe('janeiro de 2026');
  });
});
