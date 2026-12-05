import './style.css';
import { slugify } from './slugify.js';

const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
const slug = slugify('My First Site with CI/CD');

document.querySelector('#app').innerHTML = `
  <main style="font-family: system-ui, sans-serif; max-width: 640px; margin: 40px auto; padding: 0 16px;">
    <h1>Практична робота 6: CI/CD</h1>
    <p>Результат slugify: <strong>${slug}</strong></p>
    <p>API: <code>${apiUrl}</code></p>
  </main>
`;