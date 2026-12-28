import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { FluentProvider, createLightTheme, type BrandVariants } from '@fluentui/react-components';
import App from './app/App';
import './styles/global.css';
import './styles/storefront.css';

const brandRamp: BrandVariants = {
  10: '#061a33', 20: '#09284c', 30: '#0d315c', 40: '#103968',
  50: '#123b70', 60: '#194b83', 70: '#245b96', 80: '#326ba8',
  90: '#447db8', 100: '#5d91c6', 110: '#79a6d2', 120: '#98bbde',
  130: '#b5cfe9', 140: '#cfe0f2', 150: '#e3edf8', 160: '#f2f7fc'
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <FluentProvider theme={createLightTheme(brandRamp)} className="app-provider">
      <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App /></HashRouter>
    </FluentProvider>
  </React.StrictMode>
);
