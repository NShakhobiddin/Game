import { render } from 'preact';
import './styles/base.css';
import './styles/ui.css';
import './styles/screens.css';
import { App } from './app';
import { E2E } from './platform/env';

// Brauzerning o'z harakatlari bolaga xalaqit bermasligi uchun
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('dragstart', (e) => e.preventDefault());

// Avtomatik sinovda animatsiyalar o'chiriladi (elementlar qimirlamay turishi uchun)
if (E2E) document.documentElement.classList.add('e2e');

render(<App />, document.getElementById('app')!);
