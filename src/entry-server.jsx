import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Used at build time only (scripts/prerender.mjs) to write the page's HTML
// into dist/index.html, so crawlers get full content without running JS.
export const render = () => renderToString(<App />);
