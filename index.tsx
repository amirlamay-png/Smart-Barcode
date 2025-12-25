
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Inject Tailwind custom configuration
const script = document.createElement('script');
script.innerHTML = `
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          primary: {
            50: '#f0f9ff',
            100: '#e0f2fe',
            200: '#bae6fd',
            300: '#7dd3fc',
            400: '#38bdf8',
            500: '#0ea5e9',
            600: '#0284c7',
            700: '#0369a1',
            800: '#075985',
            900: '#0c4a6e',
          },
        },
      },
    },
  };
`;
document.head.appendChild(script);

// Ensure the scanner script is loaded
const scannerScript = document.createElement('script');
scannerScript.src = "https://unpkg.com/html5-qrcode";
document.head.appendChild(scannerScript);

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error("Could not find root element to mount to");

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
