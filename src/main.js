import './ui/style.css';
import { Game } from './game.js';

const game = new Game(document.getElementById('stage'));
window.__game = game.debugApi();
game.start().catch((err) => {
  console.error(err);
  const el = document.getElementById('boot');
  if (el) {
    el.classList.remove('done');
    el.style.opacity = '1';
    el.textContent = String((err && err.message) || err);
  }
});
