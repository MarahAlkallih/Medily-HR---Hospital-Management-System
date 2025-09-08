import "@fontsource/cairo/400.css"; // Regular
import "@fontsource/cairo/600.css"; // Semi-Bold
import "@fontsource/cairo/700.css"; // Bold


import { StrictMode } from 'react'
import * as React from 'react';
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx'
import {Provider} from "react-redux";
import store from "./app/Store.js"

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
      <StrictMode>
          <Provider store={store}>
            <App />
          </Provider>
      </StrictMode>
  </BrowserRouter>
);
