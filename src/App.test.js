import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Nathan Sweets homepage', () => {
  render(<App />);
  expect(screen.getAllByText(/Nathan Sweets/i)[0]).toBeInTheDocument();
  expect(screen.getByText(/Fresh Traditional Indian Sweets Made Every Day/i)).toBeInTheDocument();
});
