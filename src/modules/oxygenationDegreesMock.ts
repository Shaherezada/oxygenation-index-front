import type {
  OxygenationDegreeCardDto,
  OxygenationDegreeFeedDto,
  OxygenationDegreeResponseDto,
} from '../api/Api';

// файлы mock лежат в проекте, путь начинается с имени репозитория
const MOCK_MEDIA = `${import.meta.env.BASE_URL}mock-media`;

// Опубликованные степени из seed.sql бэкенда, по возрастанию id.
// Тексты и цифры: Berlin Definition (JAMA, 2012), ARDSNet ARMA (2000),
// PROSEVA (2013), ROSE (2019), EOLIA (NEJM, 2018).
// Фото и видео лежат в public/mock-media. У рефрактерной гипоксемии поля
// пустые - для неё показываются изображение и видео по умолчанию
const OXYGENATION_DEGREES_MOCK: (OxygenationDegreeResponseDto & {
  likesCount: number;
})[] = [
  {
    id: 1,
    degreeName: 'Нормальная оксигенация',
    description:
      'Расчётное отношение PaO2/FiO2 в диапазоне 400-500 мм рт. ст. соответствует нормальному газообмену в лёгких. Например, при PaO2 95 мм рт. ст. и дыхании атмосферным воздухом (FiO2 = 0,21) индекс равен 452 мм рт. ст. Признаков острого респираторного дистресс-синдрома нет, респираторная поддержка не требуется.',
    imageUrl: `${MOCK_MEDIA}/normal-oxygenation.jpg`,
    videoUrl: `${MOCK_MEDIA}/normal-oxygenation.mp4`,
    pfRatioUpperBound: 500,
    mortalityRate: 0,
    likesCount: 2,
  },
  {
    id: 2,
    degreeName: 'ОРДС лёгкой степени',
    description:
      'Лёгкая степень острого респираторного дистресс-синдрома по Берлинскому определению: 200 < PaO2/FiO2 <= 300 мм рт. ст. при положительном давлении конца выдоха (ПДКВ) не менее 5 см вод. ст. Госпитальная летальность по данным ARDS Definition Task Force составляет около 27 %. Показана неинвазивная вентиляция лёгких или высокопоточная оксигенотерапия.',
    imageUrl: `${MOCK_MEDIA}/mild-ards.jpg`,
    videoUrl: `${MOCK_MEDIA}/mild-ards.mp4`,
    pfRatioUpperBound: 300,
    mortalityRate: 27,
    likesCount: 4,
  },
  {
    id: 3,
    degreeName: 'ОРДС средней степени',
    description:
      'Умеренная (средняя) степень ОРДС: 100 < PaO2/FiO2 <= 200 мм рт. ст. при ПДКВ не менее 5 см вод. ст. Госпитальная летальность около 32 %. Требуется инвазивная ИВЛ с протективными параметрами: дыхательный объём 6 мл/кг должной массы тела, давление плато не выше 30 см вод. ст. (ARDSNet ARMA, 2000).',
    imageUrl: `${MOCK_MEDIA}/moderate-ards.jpg`,
    videoUrl: `${MOCK_MEDIA}/moderate-ards.mp4`,
    pfRatioUpperBound: 200,
    mortalityRate: 32,
    likesCount: 3,
  },
  {
    id: 4,
    degreeName: 'ОРДС тяжёлой степени',
    description:
      'Тяжёлая степень ОРДС: PaO2/FiO2 <= 100 мм рт. ст. при ПДКВ не менее 5 см вод. ст. Летальность достигает 45 %. Показана прон-позиция не менее 16 часов в сутки (PROSEVA, 2013) и оценка показаний к экстракорпоральной мембранной оксигенации. Рутинная миорелаксация после исследования ROSE (2019) больше не рекомендуется.',
    imageUrl: `${MOCK_MEDIA}/severe-ards.jpg`,
    videoUrl: `${MOCK_MEDIA}/severe-ards.mp4`,
    pfRatioUpperBound: 100,
    mortalityRate: 45,
    likesCount: 5,
  },
  {
    id: 5,
    degreeName: 'Рефрактерная гипоксемия',
    description:
      'Рефрактерная гипоксемия: PaO2/FiO2 сохраняется ниже 80 мм рт. ст. более 6 часов несмотря на протективную ИВЛ, прон-позицию и миорелаксацию. По критериям отбора исследования EOLIA рассматривается вено-венозная экстракорпоральная мембранная оксигенация. При продолжении конвенциональной ИВЛ 60-дневная летальность составляет 46 %.',
    imageUrl: '',
    videoUrl: '',
    pfRatioUpperBound: 80,
    mortalityRate: 46,
    likesCount: 3,
  },
];

// Mock повторяет ответы веб-сервиса и нужен, когда он недоступен.
// Используется только для гостя: врачу без бэкенда показывать нечего

// список с фильтром по верхней границе индекса PaO2/FiO2
export const getOxygenationDegreesMock = (
  maxPfRatio: number,
): OxygenationDegreeCardDto[] =>
  OXYGENATION_DEGREES_MOCK.filter(
    (degree) =>
      degree.pfRatioUpperBound !== null &&
      degree.pfRatioUpperBound <= maxPfRatio,
  ).map((degree) => ({ ...degree, isCreator: 0 }));

// лента: степень по id или, если next = true, следующая за ней;
// после последней снова первая, как в бэкенде
export const getOxygenationDegreeFeedMock = (
  id: number,
  next: boolean,
): OxygenationDegreeFeedDto | undefined => {
  const degree = next
    ? (OXYGENATION_DEGREES_MOCK.find((item) => item.id > id) ??
      OXYGENATION_DEGREES_MOCK[0])
    : OXYGENATION_DEGREES_MOCK.find((item) => item.id === id);
  // гость лайк не ставит, поэтому isLiked всегда 0
  return degree && { ...degree, isLiked: 0 };
};
