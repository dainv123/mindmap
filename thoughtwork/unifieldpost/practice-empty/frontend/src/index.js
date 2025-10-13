import React, {lazy, Suspense} from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';
// import App from './App';
const App = lazy(() => import('./App'))

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Suspense fallback ={<>Loading</>}>
    <App />
    </Suspense>
  </React.StrictMode>
);

