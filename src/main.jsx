import { createRoot } from 'react-dom/client';
import App from './App';

// No <StrictMode>: the report engine attaches DOM listeners once per mount and is torn down on unmount.
createRoot(document.getElementById('root')).render(<App />);
