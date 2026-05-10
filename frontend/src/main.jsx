/**
 * @fileoverview Application entry point
 * @module main
 */

import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/index.css';
import App from './App.jsx';

/**
 * Application Bootstrap
 * 
 * - Creates React root
 * - Wraps app in BrowserRouter for client-side routing
 * - Renders main App component
 */
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
