import { useEffect, useMemo, useState } from "react";
import {
  searchTV,
  getTVDetails,
  getSeasonEpisodes,
  getImage,
} from "../services/tmdb";
import { EARLY_EPISODES, SPECIAL_EPISODES } from "../data/earlyEpisodes";
import ContentCard from "../components/ContentCard";
import { Search, RefreshCw } from "lucide-react";

const YEARS = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];

function GoingSeventeen() {
  const [show, setShow] = useState(null);
  const [episodesByYear, setEpisodesByYear] = useState({});
  const [selectedYear, setSelectedYear] = useState(2017);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingEpisodes, setLoadingEpisodes] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadArchive() {
      try {
        setLoading(true);
        setLoadingEpisodes(true);
        setError("");

        const results = await searchTV("Going Seventeen");

        const match = results.find(
          (item) => item.name?.toLowerCase() === "going seventeen",
        );

        if (!match) {
          throw new Error("Going Seventeen tidak ditemukan di TMDB.");
        }

        const details = await getTVDetails(match.id);

        if (cancelled) return;

        setShow(details);

        const seasons = (details.seasons || []).filter(
          (season) => season.season_number >= 0,
        );

        const seasonResults = await Promise.allSettled(
          seasons.map((season) =>
            getSeasonEpisodes(match.id, season.season_number),
          ),
        );

        if (cancelled) return;

        const groupedEpisodes = {};

        YEARS.forEach((year) => {
          groupedEpisodes[year] = [];
        });

        seasonResults.forEach((result) => {
          if (result.status !== "fulfilled") return;

          const seasonEpisodes = result.value.episodes || [];

          seasonEpisodes.forEach((episode) => {
            if (!episode.air_date) return;

            const year = Number(episode.air_date.slice(0, 4));

            if (!YEARS.includes(year)) return;

            groupedEpisodes[year].push({
              ...episode,
              id: `tmdb-${episode.id}`,
              year,
              youtubeUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(
                `SEVENTEEN GOING SEVENTEEN ${episode.name} ${year}`,
              )}`,
            });
          });
        });

        groupedEpisodes[2017] = EARLY_EPISODES.filter(
          (episode) => episode.year === 2017,
        );

        groupedEpisodes[2018] = EARLY_EPISODES.filter(
          (episode) => episode.year === 2018,
        );

        groupedEpisodes[2026] = [...groupedEpisodes[2026], ...SPECIAL_EPISODES];

        YEARS.forEach((year) => {
          const uniqueEpisodes = new Map();

          groupedEpisodes[year].forEach((episode) => {
            uniqueEpisodes.set(String(episode.id), episode);
          });

          groupedEpisodes[year] = Array.from(uniqueEpisodes.values()).sort(
            (a, b) => {
              const dateA = a.air_date || "";
              const dateB = b.air_date || "";

              if (dateA && dateB) return dateA.localeCompare(dateB);

              return (a.episode_number || 0) - (b.episode_number || 0);
            },
          );
        });

        setEpisodesByYear(groupedEpisodes);
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Gagal memuat arsip episode.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
          setLoadingEpisodes(false);
        }
      }
    }

    loadArchive();

    return () => {
      cancelled = true;
    };
  }, [retry]);

  const displayedEpisodes = useMemo(() => {
    return episodesByYear[selectedYear] || [];
  }, [episodesByYear, selectedYear]);

  const filteredEpisodes = useMemo(() => {
    const keyword = searchTerm.toLowerCase().trim();

    if (!keyword) return displayedEpisodes;

    return displayedEpisodes.filter((episode) =>
      `${episode.name || ""} ${episode.episode_number || ""} ${
        episode.air_date || ""
      }`
        .toLowerCase()
        .includes(keyword),
    );
  }, [displayedEpisodes, searchTerm]);

  function chooseYear(year) {
    setSelectedYear(year);
    setSearchTerm("");
  }

  if (loading) {
    return (
      <main className="page-container">
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Preparing the Going Seventeen archive...</p>
        </div>
      </main>
    );
  }

  if (error && !show) {
    return (
      <main className="page-container">
        <div className="error-state">
          <h2>Unable to load the archive</h2>
          <p>{error}</p>
          <button
            className="soft-button"
            onClick={() => setRetry((value) => value + 1)}
          >
            <RefreshCw size={16} /> Try again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container episodes-page">
      <section className="page-intro">
        <span className="eyebrow">THE SEVENTEEN VARIETY ARCHIVE</span>
        <h1>Going Seventeen</h1>
        <p>
          Every laugh, every challenge, and every unforgettable moment. Explore
          the original episodes from the beginning.
        </p>
      </section>

      {show && (
        <section className="show-feature">
          <div className="show-feature-image">
            <img
              src={
                getImage(show.backdrop_path, "original") ||
                getImage(show.poster_path, "original")
              }
              alt="Going Seventeen"
            />
          </div>

          <div className="show-feature-content">
            <span className="feature-label">SEVENTEEN ORIGINAL CONTENT</span>
            <h2>GOING SEVENTEEN</h2>
            <p>
              A variety show by SEVENTEEN, filled with games, challenges,
              behind-the-scenes moments, and fun.
            </p>

            <div className="feature-meta">
              <span>Since 2017</span>
              <span>Variety Show</span>
            </div>
          </div>
        </section>
      )}

      <section className="episode-section">
        <div className="episode-section-heading">
          <div>
            <span className="eyebrow">FIND YOUR FAVORITE MOMENTS</span>
            <h2>Episode Archive</h2>
            <p>Choose a year to browse its episodes</p>
          </div>

          <div className="episode-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search episode..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>

        <div className="season-list">
          {YEARS.map((year) => (
            <button
              key={year}
              className={
                selectedYear === year ? "season-button active" : "season-button"
              }
              onClick={() => chooseYear(year)}
            >
              {year}
            </button>
          ))}
        </div>

        <div className="episode-results-info">
          <span>{filteredEpisodes.length} episodes</span>
          <span>GOING SEVENTEEN {selectedYear}</span>
        </div>

        {loadingEpisodes ? (
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Loading episodes...</p>
          </div>
        ) : filteredEpisodes.length > 0 ? (
          <div className="episode-grid">
            {filteredEpisodes.map((episode) => (
              <ContentCard
                key={episode.id}
                item={episode}
                fallbackImage={getImage(show?.poster_path, "w500")}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No episodes found</h3>
            <p>
              There are no episodes available for this year {selectedYear}, or
              no episodes match your search.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default GoingSeventeen;
