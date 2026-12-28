import { useEffect, useMemo, useState } from "react";

function ContentCard({ item, fallbackImage }) {
  const imageOptions = useMemo(() => {
    const options = [];

    if (item.videoId) {
      options.push(
        `https://i.ytimg.com/vi/${item.videoId}/maxresdefault.jpg`,
        `https://i.ytimg.com/vi/${item.videoId}/sddefault.jpg`,
        `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`,
        `https://i.ytimg.com/vi/${item.videoId}/mqdefault.jpg`,
      );
    }

    if (item.still_path) {
      options.push(
        `https://image.tmdb.org/t/p/w780${item.still_path}`,
        `https://image.tmdb.org/t/p/w500${item.still_path}`,
      );
    }

    if (fallbackImage) {
      options.push(
        `https://image.tmdb.org/t/p/w500${fallbackImage}`,
        `https://image.tmdb.org/t/p/original${fallbackImage}`,
      );
    }

    return [...new Set(options)];
  }, [item.videoId, item.still_path, fallbackImage]);

  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    setImageIndex(0);
  }, [item.id]);

  const image = imageOptions[imageIndex];

  const youtubeUrl =
    item.youtubeUrl ||
    (item.videoId
      ? `https://www.youtube.com/watch?v=${item.videoId}`
      : `https://www.youtube.com/results?search_query=${encodeURIComponent(
          `SEVENTEEN GOING SEVENTEEN ${item.name} official`,
        )}`);

  function handleImageError() {
    setImageIndex((current) => current + 1);
  }

  return (
    <article className="episode-card">
      <a
        href={youtubeUrl}
        target="_blank"
        rel="noreferrer"
        className="episode-card-link"
      >
        <div className="episode-poster">
          {image ? (
            <img
              key={image}
              src={image}
              alt={item.name}
              loading="lazy"
              onError={handleImageError}
            />
          ) : (
            <div className="episode-image-placeholder">
              <span>GOING</span>
              <strong>SEVENTEEN</strong>
              <small>EP. {item.episode_number}</small>
            </div>
          )}

          <span className="episode-number-badge">
            EP. {item.episode_number}
          </span>

          <span className="episode-play-overlay">▶</span>
        </div>
      </a>

      <div className="episode-card-info">
        <h3>{item.name}</h3>
        <p>{item.air_date || item.year || "SEVENTEEN"}</p>
      </div>

      <a
        className="youtube-link"
        href={youtubeUrl}
        target="_blank"
        rel="noreferrer"
      >
        Watch on YouTube ↗
      </a>
    </article>
  );
}

export default ContentCard;
