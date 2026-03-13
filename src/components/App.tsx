import type { ChangeEvent } from 'react';
import { useMemo, useState } from 'react';
import { initialMovies } from '../data/movies';
import type { FilterMode, Movie, ViewMode } from '../types/movie';
import {
  countFavoriteMovies,
  filterMovies,
  toggleMovieFavorite,
} from '../utils/movie-utils';
import { MovieGrid } from './MovieGrid';
import { MovieToolbar } from './MovieToolbar';

export default function App() {
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const favoriteCount = useMemo(() => countFavoriteMovies(movies), [movies]);

  const filteredMovies = useMemo(
    () => filterMovies(movies, filterMode, searchQuery),
    [filterMode, movies, searchQuery],
  );

  const handleFavoriteToggle = (movieId: number) => {
    setMovies((currentMovies) => toggleMovieFavorite(currentMovies, movieId));
  };

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  return (
    <div className="app-shell">
      <main className="app">
        <section className="hero">
          <div className="hero__content">
            <h1>Каталог фильмов с избранным</h1>
            <p>
              Каталог хранится в коде, фильмы можно искать, фильтровать по
              избранному и переключать между режимами плитки и списка.
            </p>
          </div>

          <div className="hero__stats" aria-label="Статистика каталога">
            <div className="stat-card">
              <span className="stat-card__label">Всего фильмов</span>
              <strong>{movies.length}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">В избранном</span>
              <strong>{favoriteCount}</strong>
            </div>
          </div>
        </section>

        <MovieToolbar
          activeFilter={filterMode}
          activeView={viewMode}
          totalCount={movies.length}
          favoriteCount={favoriteCount}
          searchQuery={searchQuery}
          onFilterChange={setFilterMode}
          onSearchChange={handleSearchChange}
          onViewChange={setViewMode}
        />

        <MovieGrid
          movies={filteredMovies}
          viewMode={viewMode}
          onFavoriteToggle={handleFavoriteToggle}
        />
      </main>
    </div>
  );
}
