import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { BannerCarousel } from './BannerCarousel';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('product banner carousel', () => {
  it('advances to the next banner', () => {
    render(<BannerCarousel />);

    fireEvent.click(screen.getByRole('button', { name: 'Next banner' }));

    expect(screen.getByRole('group', { name: /Slide 2 of 11: CGDI BMW programmer/ })).toHaveAttribute('aria-hidden', 'false');
    const firstSlides = document.querySelectorAll('.banner-carousel__slide[aria-label^="Slide 1 of 11"]');
    expect(firstSlides.length).toBe(2);
    expect(Array.from(firstSlides).every(slide => slide.getAttribute('tabindex') === '-1')).toBe(true);
  });

  it('moves to the last banner from the first', () => {
    render(<BannerCarousel />);

    fireEvent.click(screen.getByRole('button', { name: 'Previous banner' }));

    expect(screen.getByRole('group', { name: /Slide 11 of 11: Car locks and ignition switches/ })).toHaveAttribute('aria-hidden', 'false');
  });

  it('pauses automatic rotation when paused', async () => {
    vi.useFakeTimers();
    render(<BannerCarousel />);

    fireEvent.click(screen.getByRole('button', { name: 'Pause automatic rotation' }));
    await act(async () => {
      vi.advanceTimersByTime(12000);
    });

    expect(screen.getByRole('button', { name: 'Resume automatic rotation' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('group', { name: /Slide 1 of 11:/ })).toHaveAttribute('aria-hidden', 'false');
  });
});
