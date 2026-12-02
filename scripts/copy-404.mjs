import { copyFileSync } from 'node:fs';

// GitHub Pages не знает про маршруты React Router: на адрес страницы
// /oxygenation-degrees он отдаёт 404.html. Копия index.html на этом месте
// запускает приложение, и роутер сам открывает нужную страницу
copyFileSync('dist/index.html', 'dist/404.html');
