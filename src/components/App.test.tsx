import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('filters movies by search query', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByRole('textbox', { name: /поиск по названию/i }),
      'дюна',
    );

    expect(screen.getByRole('heading', { name: 'Дюна' })).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Интерстеллар' }),
    ).not.toBeInTheDocument();
  });

  it('updates favorites and shows movie in favorites filter', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole('button', { name: /добавить матрица в избранное/i }),
    );
    await user.click(screen.getByRole('button', { name: /только избранные/i }));

    const matrixCard = screen
      .getByRole('heading', { name: 'Матрица' })
      .closest('.movie-card');

    expect(matrixCard).not.toBeNull();
    expect(
      within(matrixCard as HTMLElement).getByText('В избранном'),
    ).toBeInTheDocument();
  });

  it('switches catalog layout to list view', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(screen.getByRole('button', { name: 'Список' }));

    expect(container.querySelector('.movie-layout--list')).toBeInTheDocument();
  });
});
