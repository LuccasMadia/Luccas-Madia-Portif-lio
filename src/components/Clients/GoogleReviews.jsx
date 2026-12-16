import { LogoLoop } from '../LogoLoop/LogoLoop';
import { formatMonthYear, formatRating } from './clientsData';
import { Stars } from '../Stars/Stars';

const external = { target: '_blank', rel: 'noopener noreferrer' };

function renderReview(review) {
  return (
    <article className="google-reviews__card">
      <div className="google-reviews__stars" role="img" aria-label={`Nota ${review.rating} de 5`}>
        <Stars rating={review.rating} />
      </div>
      <p className="google-reviews__text">{`“${review.text}”`}</p>
      <div className="google-reviews__author">
        <span className="google-reviews__avatar" aria-hidden="true">
          {review.author.charAt(0).toUpperCase()}
        </span>
        <div>
          <strong>{review.author}</strong>
          <span className="google-reviews__date">{formatMonthYear(review.date)}</span>
        </div>
      </div>
    </article>
  );
}

export function GoogleReviews({ reviews }) {
  const rating = formatRating(reviews.rating);

  return (
    <div className="google-reviews">
      <div className="google-reviews__summary" data-assemble>
        <div className="google-reviews__score">
          <span className="google-reviews__logo" aria-hidden="true">
            G
          </span>
          <span className="google-reviews__rating">{rating}</span>
          <div>
            <div className="google-reviews__stars" role="img" aria-label={`Nota ${rating} de 5`}>
              <Stars rating={reviews.rating} />
            </div>
            <div className="google-reviews__total">{`${reviews.total} avaliações no Google`}</div>
          </div>
        </div>
        <div className="google-reviews__actions">
          <a href={reviews.profileUrl} className="btn btn--outline" {...external}>
            Ver no Google
          </a>
          <a href={reviews.writeReviewUrl} className="btn btn--primary" {...external}>
            Deixe sua avaliação
          </a>
        </div>
      </div>

      {/* mesma faixa girando da seção de tecnologias; pausa com o mouse em cima para dar tempo de ler */}
      <LogoLoop
        logos={reviews.items}
        renderItem={renderReview}
        speed={40}
        direction="left"
        gap={20}
        pauseOnHover
        fadeOut
        fadeOutColor="var(--bg)"
        className="google-reviews__loop"
        ariaLabel="Avaliações de clientes no Google"
      />
    </div>
  );
}
