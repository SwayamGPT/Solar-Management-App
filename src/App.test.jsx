import { render, screen } from '@testing-library/react';
import App from './App';

vi.mock('axios', () => ({
  default: { get: vi.fn(() => Promise.resolve({ data: [] })) }
}));

test('renders the app header and navigation', async () => {
  render(<App />);
  expect(await screen.findByText(/solar energy management/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('href', '/dashboard');
});
