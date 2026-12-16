import { FiArrowUpRight } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { featuredReviews, formatMonthYear, formatRating } from './clientsData';
import { Stars } from '../Stars/Stars';

const external = { target: '_blank', rel: 'noopener noreferrer' };

// Avaliações do Google, só tipografia: uma linha com a nota e os dois links, e as avaliações mais recentes
// como citações, sem cartão e sem movimento. A nota já diz as estrelas; cada citação leva só nome e mês.
export function GoogleReviews({ reviews }) {
  const rating = formatRating(reviews.rating);

  return (
    <div className="google-reviews">
      <header className="google-reviews__head" data-reveal>
        <p className="google-reviews__score">
          <FcGoogle className="google-reviews__google" aria-hidden="true" />
          <strong className="google-reviews__rating">{rating}</strong>
          <span className="google-reviews__stars" role="img" aria-label={`Nota ${rating} de 5`}>
            <Stars rating={reviews.rating} />
          </span>
          <span className="google-reviews__total">{`${reviews.total} avaliações no Google`}</span>
        </p>
        <div className="google-reviews__links">
          <a href={reviews.profileUrl} {...external}>
            Ver no Google
            <FiArrowUpRight aria-hidden="true" />
          </a>
          <a href={reviews.writeReviewUrl} {...external}>
            Deixe sua avaliação
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </header>

      <ul className="google-reviews__list" aria-label="Avaliações de clientes no Google">
        {featuredReviews(reviews).map((review) => (
          <li key={review.id} className="google-reviews__item" data-reveal>
            <blockquote className="google-reviews__quote">
              <p>{`“${review.text}”`}</p>
            </blockquote>
            <p className="google-reviews__cite">
              <strong>{review.author}</strong>
              <span>{formatMonthYear(review.date)}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
