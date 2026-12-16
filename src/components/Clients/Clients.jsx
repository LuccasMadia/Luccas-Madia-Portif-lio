import { ClientMediaGrid } from './ClientMediaGrid';
import { GoogleReviews } from './GoogleReviews';
import { hasClientsContent, shouldShowMedia, shouldShowReviews } from './clientsData';
import './Clients.css';

export function Clients({ media, reviews }) {
  if (!hasClientsContent(media, reviews)) return null;

  return (
    <section id="clientes" className="clients">
      <h2 className="section-title clients__title" data-reveal>Quem já trabalha comigo</h2>
      <p className="clients__lead" data-reveal>
        Negócios de verdade, com resultado de verdade. Veja quem já usa as placas, os sites e os sistemas.
      </p>
      {shouldShowMedia(media) && <ClientMediaGrid media={media} />}
      {shouldShowReviews(reviews) && <GoogleReviews reviews={reviews} />}
    </section>
  );
}
