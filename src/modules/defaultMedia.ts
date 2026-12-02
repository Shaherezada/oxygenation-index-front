// изображение и видео по умолчанию лежат в самом проекте, в public/media;
// подставляются, когда у степени поле imageUrl или videoUrl пустое.
// BASE_URL - путь приложения из vite.config.ts: /oxygenation-index-front/
export const DEFAULT_IMAGE = `${import.meta.env.BASE_URL}media/default-oxygenation-degree.jpg`;
export const DEFAULT_VIDEO = `${import.meta.env.BASE_URL}media/default-oxygenation-degree.mp4`;

// Веб-сервис отдаёт полный адрес файла в MinIO:
// http://localhost:9000/oxygenation-media/oxygenation-degree-<uuid>.jpg.
// Убираем начало до имени бакета: /oxygenation-media/... запрашивается
// у того же сервера Node.js, и второй маршрут прокси пересылает его в MinIO.
// Поэтому файлы открываются и на телефоне по IP ноутбука
export const toMediaUrl = (url: string, defaultUrl: string) =>
  url
    ? url.replace(/^https?:\/\/[^/]+(?=\/oxygenation-media\/)/, '')
    : defaultUrl;
