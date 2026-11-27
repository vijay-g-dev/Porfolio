import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio with developer name', () => {
  render(<App />);
  const nameElements = screen.getAllByText(/Vijay G/i);
  expect(nameElements.length).toBeGreaterThan(0);
});
