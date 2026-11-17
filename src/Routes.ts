// адреса страниц приложения; лента всегда открывается с id степени
export const ROUTES = {
  FEED: '/oxygenation-degrees/feed',
  DRAFT: '/oxygenation-degrees/draft',
  GRID: '/oxygenation-degrees',
  LOGIN: '/doctors/login',
};

export type RouteKeyType = keyof typeof ROUTES;

// подписи пунктов нижней панели
export const ROUTE_LABELS: { [key in RouteKeyType]: string } = {
  FEED: 'Лента',
  DRAFT: 'Добавление',
  GRID: 'Плитка',
  LOGIN: 'Вход',
};

// после входа на месте пункта «Вход» стоит «Выход»
export const LOGOUT_LABEL = 'Выход';
