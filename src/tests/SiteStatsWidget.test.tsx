import { render, screen } from '@testing-library/react';
import SiteStatsWidget from '../components/SiteStatsWidget';

vi.mock('../data/stats.json', () => ({
  default: {
    generatedAt: '2026-01-01T00:00:00.000Z',
    coverage: { lines: 50, statements: 50, branches: 50, functions: 50 },
    lighthouse: { accessibility: 80, performance: 40, lcp: 5000, cls: 0.3 },
  },
}));

describe('SiteStatsWidget with poor scores', () => {
  it('rates low scores as poor and middling scores as fair', () => {
    render(<SiteStatsWidget open />);
    const [coverage, accessibility, performance] = screen
      .getAllByRole('meter')
      .map((meter) => meter.closest('[data-score]'));
    expect(coverage).toHaveAttribute('data-score', 'poor');
    expect(accessibility).toHaveAttribute('data-score', 'fair');
    expect(performance).toHaveAttribute('data-score', 'poor');
  });

  it('colours the score values to match their rating', () => {
    render(<SiteStatsWidget open />);
    expect(screen.getByText('50/100')).toHaveClass('mako-red');
    expect(screen.getByText('80/100')).toHaveClass('mako-yellow');
    expect(screen.getByText('5.0s')).toHaveClass('mako-red');
  });

  it('shows the coverage breakdown in the stat table', () => {
    render(<SiteStatsWidget open />);
    expect(screen.getByText('Statements')).toBeInTheDocument();
    expect(screen.getAllByText('50%')).toHaveLength(3);
  });

  it('shows slow paint and layout shift values', () => {
    render(<SiteStatsWidget open />);
    expect(screen.getByText('5.0s')).toBeInTheDocument();
    expect(screen.getByText('0.300')).toBeInTheDocument();
  });
});
