import { describe, expect, it, vi } from 'vitest';
import { initialMovies } from '../data/movies';
import {
  countFavoriteMovies,
  filterMovies,
  filterMoviesAsync,
  toggleMovieFavorite,
} from './movie-utils';

describe('movie-utils', () => {
  it('counts favorite movies synchronously', () => {
    expect(countFavoriteMovies(initialMovies)).toBe(5);
  });

  it('toggles favorite status for a selected movie', () => {
    const updatedMovies = toggleMovieFavorite(initialMovies, 11);
    const matrixMovie = updatedMovies.find((movie) => movie.id === 11);

    expect(matrixMovie?.isFavorite).toBe(true);
    expect(filterMovies(updatedMovies, 'favorites', 'матрица')).toHaveLength(1);
  });

  it('filters movies asynchronously', async () => {
    vi.useFakeTimers();

    const filteredMoviesPromise = filterMoviesAsync(
      initialMovies,
      'favorites',
      'дюна',
      25,
    );

    await vi.advanceTimersByTimeAsync(25);

    await expect(filteredMoviesPromise).resolves.toEqual([
      expect.objectContaining({ id: 3, title: 'Дюна' }),
    ]);

    vi.useRealTimers();
  });
});
