import { render, screen } from '@testing-library/react';
import App from '../src/App';

test('renders header title', () => {
  render(<App />);
  expect(screen.getByText('Reconciliation Service')).toBeInTheDocument();
});

test('renders File & Reconcile panel by default', () => {
  render(<App />);
  expect(screen.getByText('File & Reconcile')).toBeInTheDocument();
});