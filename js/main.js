import { header, footer } from './templates/template.js';
import darkMode from './utils/darkMode.js';
import menu from './utils/menu.js';
import skillsList from './utils/skillsList.js';
import cheatsheetsList from './utils/cheatsheetsList.js';
import resourcesGenerator from './utils/resourcesGenerator.js';
import projectsList from './utils/projectsList.js';
import formMessage from './utils/formMessage.js';
import getWeather from './utils/weather.js';

// Cargar templates de header y footer
const siteHeader = document.querySelector('header');
const siteFooter = document.querySelector('footer');

if (siteHeader) {
  siteHeader.innerHTML = header;
}

if (siteFooter) {
  siteFooter.innerHTML = footer;
}

// Inicializar funcionalidades (después de cargar el header)
darkMode();
menu();
skillsList();
cheatsheetsList();
resourcesGenerator();
projectsList();
formMessage();
getWeather();
