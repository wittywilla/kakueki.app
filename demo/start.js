// The stand-in server goes in first, then the real app starts.
import { reset } from './server.js';
document.getElementById('demo-reset').onclick = () => { reset(); location.hash = ''; location.reload(); };
if (window.top !== window) document.documentElement.classList.add('framed');
await import('./app/app.js');
