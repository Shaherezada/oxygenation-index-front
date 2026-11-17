// изображение и видео по умолчанию лежат в самом проекте, в public/media;
// подставляются, когда у степени поле imageUrl или videoUrl пустое
export const DEFAULT_IMAGE = '/media/default-oxygenation-degree.jpg';
export const DEFAULT_VIDEO = '/media/default-oxygenation-degree.mp4';

// Веб-сервис отдаёт полный адрес файла в MinIO:
// http://localhost:9000/oxygenation-media/oxygenation-degree-<uuid>.jpg.
// Убираем начало до имени бакета: /oxygenation-media/... запрашивается
// у localhost:5173, и второй маршрут прокси Vite пересылает его в MinIO
export const toMediaUrl = (url: string, defaultUrl: string) =>
  url
    ? url.replace(/^https?:\/\/[^/]+(?=\/oxygenation-media\/)/, '')
    : defaultUrl;
