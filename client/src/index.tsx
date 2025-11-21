import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import StoreContextProvider from './Context/StoreContext';
import UserContextProvider from './Context/UserContext';

const container = document.getElementById('root');
const root = container ? ReactDOM.createRoot(container) : null;

if (root) {
  root.render(
    <BrowserRouter>
      <UserContextProvider>
        <StoreContextProvider>
          <App />
        </StoreContextProvider>
      </UserContextProvider>
    </BrowserRouter>
  );
}

reportWebVitals();
