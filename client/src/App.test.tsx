import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import StoreContextProvider from './Context/StoreContext';

test('renders header text', () => {
  render(
    <BrowserRouter>
      <StoreContextProvider>
        <App />
      </StoreContextProvider>
    </BrowserRouter>
  );
  const headerElement = screen.getByText(/Order your favourite food here/i);
  expect(headerElement).toBeInTheDocument();
});
