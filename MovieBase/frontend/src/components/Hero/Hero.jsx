import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { fetchTrending } from "../../services/api";
import { getYear } from "../../utils/date";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Hero.css";

const FALLBACK_BG = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1920&q=80";

function HeroSkeleton() {
  return (
    <div className="hero-swiper hero-skeleton">
      <div className="hero hero-skeleton">
        <div className="hero-overlay hero-skeleton-overlay">
          <div className="hero-skeleton-line hero-skeleton-badge" />
          <div className="hero-skeleton-line hero-skeleton-title" />
          <div className="hero-skeleton-line hero-skeleton-meta" />
          <div className="hero-skeleton-line hero-skeleton-copy" />
          <div className="hero-skeleton-actions">
            <div className="hero-skeleton-button" />
            <div className="hero-skeleton-button" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchTrending("movie", "week");
        setMovies((data.movies || []).filter((m) => !m.adult).slice(0, 8));
      } catch (e) {
        console.error("Hero failed to load:", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <HeroSkeleton />;
  if (movies.length === 0) return null;

  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      autoplay={{ delay: 6000, disableOnInteraction: false }}
      loop={movies.length > 1}
      pagination={{ clickable: true }}
      navigation
      className="hero-swiper"
    >
      {movies.map((movie) => {
        const bg = movie.backdrop_url || movie.poster_url || FALLBACK_BG;
        const year = getYear(movie.release_date);

        return (
          <SwiperSlide key={movie.movie_id}>
            <section className="hero" style={{ backgroundImage: `url(${bg})` }}>
              <div className="hero-overlay">
                <div className="hero-badge">{movie.imdb_rating ? `${movie.imdb_rating.toFixed(1)} Rating` : "Not Rated"}</div>
                <h1>{movie.title}</h1>

                <div className="hero-meta">
                  {year && <span>{year}</span>}
                  {movie.language && (
                    <>
                      <span className="meta-divider">•</span>
                      <span>{movie.language}</span>
                    </>
                  )}
                  {movie.duration && (
                    <>
                      <span className="meta-divider">•</span>
                      <span>{movie.duration} min</span>
                    </>
                  )}
                </div>

                <p>{movie.description || "No description available."}</p>

                <div className="hero-buttons">
                  <button className="watch-btn" onClick={() => navigate(`/trailer/${movie.movie_id}`)}>
                    Watch Trailer
                  </button>
                  <button className="details-btn" onClick={() => navigate(`/movie/${movie.movie_id}`)}>
                    More Details
                  </button>
                </div>
              </div>
            </section>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}

export default Hero;
