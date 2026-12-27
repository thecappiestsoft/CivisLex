/**
 * Punkt wejścia aplikacji CivisLex.
 * Application entry point.
 */

import './styles/main.css';
import { startApp } from './ui/app';
import './cappy-a11y.css';
import './cappy-a11y.js';

const root = document.getElementById('app');
if (root) startApp(root);
