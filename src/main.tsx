import { render } from 'preact';
import './styles/base.css';
import './styles/ui.css';
import './styles/screens.css';
import { App } from './app';

// Brauzerning o'z harakatlari bolaga xalaqit bermasligi uchun
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('dragstart', (e) => e.preventDefault());

render(<App />, document.getElementById('app')!);
