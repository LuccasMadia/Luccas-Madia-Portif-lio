import { FaRegStar, FaStar } from 'react-icons/fa';

// Estrelas desenhadas (não caracteres): arredonda a nota para o inteiro mais próximo.
export function Stars({ rating, className = '' }) {
  const full = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span className={`stars ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) =>
        i < full ? <FaStar key={i} data-star="full" /> : <FaRegStar key={i} data-star="empty" />
      )}
    </span>
  );
}
