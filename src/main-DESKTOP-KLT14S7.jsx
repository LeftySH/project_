import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/roboto-mono/300.css';
import '@fontsource/roboto-mono/400.css';
import '@fontsource/roboto-mono/500.css';
import '@fontsource/roboto-mono/700.css';
import './styles.css';
import App from './App.jsx';

// Нельзя выделять текст, перетаскивать картинки и открывать контекстное меню («Сохранить как…»).
// Это защита от случайного копирования; полностью остановить скачивание браузер не позволяет.
const block = (e) => e.preventDefault();
['contextmenu', 'dragstart', 'selectstart', 'copy', 'cut'].forEach((t) => document.addEventListener(t, block));

createRoot(document.getElementById('root')).render(<App />);
