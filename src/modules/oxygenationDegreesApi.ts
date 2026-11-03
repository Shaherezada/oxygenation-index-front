import { OXYGENATION_DEGREES_MOCK } from './oxygenationDegreesMock';

// степень оксигенации - поля, общие для всех ответов веб-сервиса
export interface OxygenationDegree {
  id: number;
  degreeName: string;
  description: string | null;
  imageUrl: string;
  videoUrl: string;
  pfRatioUpperBound: number | null;
  mortalityRate: number | null;
}

// карточка плитки: GET /api/oxygenation-degrees
export interface OxygenationDegreeCard extends OxygenationDegree {
  likesCount: number;
  isCreator: number;
}

// степень в ленте: GET /api/oxygenation-degrees/feed/:id
export interface OxygenationDegreeFeed extends OxygenationDegree {
  likesCount: number;
  isLiked: number;
}

// Функции повторяют методы веб-сервиса, но в ЛР5 данные берутся только из mock.
// Возвращают Promise, как будущий запрос, поэтому страницы в ЛР6 не поменяются

// список с фильтром по верхней границе индекса PaO2/FiO2
export const getOxygenationDegrees = async (
  maxPfRatio?: number,
): Promise<OxygenationDegreeCard[]> => {
  return OXYGENATION_DEGREES_MOCK.filter(
    (degree) =>
      maxPfRatio === undefined ||
      (degree.pfRatioUpperBound !== null &&
        degree.pfRatioUpperBound <= maxPfRatio),
  ).map(({ likesCount, ...degree }) => ({
    ...degree,
    likesCount,
    isCreator: 0,
  }));
};

// лента: степень по id или, если next = true, следующая за ней;
// после последней снова первая, как в бэкенде
export const getOxygenationDegreeFeed = async (
  id: number,
  next = false,
): Promise<OxygenationDegreeFeed | undefined> => {
  const degree = next
    ? (OXYGENATION_DEGREES_MOCK.find((item) => item.id > id) ??
      OXYGENATION_DEGREES_MOCK[0])
    : OXYGENATION_DEGREES_MOCK.find((item) => item.id === id);
  // гость лайк не ставит, поэтому isLiked всегда 0
  return degree && { ...degree, isLiked: 0 };
};
