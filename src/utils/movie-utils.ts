import type { FilterMode, Movie } from '../types/movie';

export function countFavoriteMovies(movies: Movie[]): number {
  return movies.filter((movie) => movie.isFavorite).length;
}

export function filterMovies(
  movies: Movie[],
  filterMode: FilterMode,
  searchQuery: string,
): Movie[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return movies.filter((movie) => {
    const passesFavoriteFilter = filterMode === 'all' ? true : movie.isFavorite;
    const passesSearchFilter = movie.title
      .toLowerCase()
      .includes(normalizedQuery);

    return passesFavoriteFilter && passesSearchFilter;
  });
}

export function toggleMovieFavorite(movies: Movie[], movieId: number): Movie[] {
  return movies.map((movie) =>
    movie.id === movieId ? { ...movie, isFavorite: !movie.isFavorite } : movie,
  );
}

export async function filterMoviesAsync(
  movies: Movie[],
  filterMode: FilterMode,
  searchQuery: string,
  delayMs = 0,
): Promise<Movie[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(filterMovies(movies, filterMode, searchQuery));
    }, delayMs);
  });
}
