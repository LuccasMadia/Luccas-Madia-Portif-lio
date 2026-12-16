import { useState } from 'react';

function MediaCaption({ item }) {
  const details = [item.person, item.service].filter(Boolean).join(' · ');
  return (
    <div className="client-media__caption">
      <strong>{item.business}</strong>
      <span>{details}</span>
    </div>
  );
}

function VideoThumb({ item }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <video
        className="client-media__video"
        src={item.src}
        poster={item.poster}
        controls
        autoPlay
        playsInline
        preload="none"
      />
    );
  }

  return (
    <>
      {item.poster && <img className="client-media__image" src={item.poster} alt="" loading="lazy" />}
      <button
        type="button"
        className="client-media__play"
        aria-label={`Assistir depoimento de ${item.business}`}
        onClick={() => setPlaying(true)}
      />
    </>
  );
}

export function ClientMediaGrid({ media }) {
  return (
    <ul className="client-media" aria-label="Fotos e depoimentos">
      {media.map((item, index) => {
        const isVideo = item.type === 'video';
        const tag = isVideo ? ['Depoimento', item.duration].filter(Boolean).join(' · ') : 'Foto';
        return (
          <li key={item.id} className="client-media__card" data-assemble data-assemble-delay={(index % 4) * 0.08}>
            <div className="client-media__thumb">
              {isVideo ? (
                <VideoThumb item={item} />
              ) : (
                <img
                  className="client-media__image"
                  src={item.src}
                  alt={item.person ? `${item.person}, ${item.business}` : item.business}
                  loading="lazy"
                />
              )}
              <span className="client-media__tag">{tag}</span>
            </div>
            <MediaCaption item={item} />
          </li>
        );
      })}
    </ul>
  );
}
