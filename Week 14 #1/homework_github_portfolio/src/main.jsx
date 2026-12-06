
import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles.css';

const rootElement = document.getElementById('root');

const application = React.createElement(
  React.StrictMode,
  null,
  React.createElement(
    HashRouter,
    null,
    React.createElement(App, null)
  )
);

ReactDOM.createRoot(rootElement).render(application);
