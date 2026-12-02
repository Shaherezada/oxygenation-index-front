import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  DEFAULT_IMAGE,
  DEFAULT_VIDEO,
  toMediaUrl,
} from '../modules/defaultMedia';
import { ROUTES } from '../Routes';
import { useAppDispatch, useAppSelector } from '../store';
import {
  getOxygenationDegreeFeed,
  likeOxygenationDegree,
} from '../store/oxygenationDegreesSlice';

// Лента: одна степень на весь экран, кнопка «Далее» листает к следующей
export const OxygenationDegreeFeedPage: FC = () => {
  // id степени из адреса /oxygenation-degrees/feed/:id
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { feedDegree, isFeedNotFound, loading } = useAppSelector(
    (state) => state.oxygenationDegrees,
  );
  const isAuthenticated = useAppSelector(
    (state) => state.doctor.isAuthenticated,
  );
  // id степени, у которой раскрыто описание; у новой степени оно снова свёрнуто
  const [openDescriptionId, setOpenDescriptionId] = useState<number>();

  // монтирование и каждая смена id в адресе: загружаем степень.
  // После «Далее» степень уже в store, второй раз её не запрашиваем
  useEffect(() => {
    if (!location.state?.isLoaded) {
      dispatch(getOxygenationDegreeFeed({ id: Number(id), next: false }));
    }
  }, [id, location.state, dispatch]);

  // событие кнопки «Далее»: thunk получает следующую степень, меняем адрес
  const handleNext = async () => {
    const next = await dispatch(
      getOxygenationDegreeFeed({ id: Number(id), next: true }),
    ).unwrap();
    navigate(`${ROUTES.FEED}/${next.id}`, { state: { isLoaded: true } });
  };

  // событие кнопки-звезды: поставить или снять лайк текущего врача
  const handleLike = () => {
    if (feedDegree) {
      dispatch(
        likeOxygenationDegree({
          id: feedDegree.id,
          isLiked: feedDegree.isLiked ? 0 : 1,
        }),
      );
    }
  };

  const degree = feedDegree?.id === Number(id) ? feedDegree : undefined;
  // описание свёрнуто в две строки, по клику раскрывается целиком
  const isDescriptionOpen =
    degree !== undefined && openDescriptionId === degree.id;

  if (isFeedNotFound) {
    return <p className="grid-page__empty">Степень оксигенации не найдена</p>;
  }

  // степень ещё загружается
  if (!degree) {
    return null;
  }

  return (
    <section className="feed">
      {/* key пересоздаёт тег video при смене степени, чтобы новое видео сразу запустилось;
          пустое поле videoUrl - видео по умолчанию из проекта.
          poster - изображение до загрузки видео и в PWA без интернета */}
      <video
        key={degree.id}
        className="feed__video"
        src={toMediaUrl(degree.videoUrl, DEFAULT_VIDEO)}
        poster={toMediaUrl(degree.imageUrl, DEFAULT_IMAGE)}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* справа поверх видео: поля предметной области, избранное и переход к следующей */}
      <aside
        className={`feed__actions ${isDescriptionOpen ? 'feed__actions--hidden' : ''}`}
      >
        <div
          className="feed__param"
          title="Верхняя граница индекса PaO₂/FiO₂, мм рт. ст."
        >
          <span className="feed__param-value">⩽{degree.pfRatioUpperBound}</span>
          <span className="feed__param-label">PaO₂/FiO₂</span>
        </div>
        <div className="feed__param" title="Госпитальная летальность">
          <span className="feed__param-value">{degree.mortalityRate}%</span>
          <span className="feed__param-label">летальность</span>
        </div>
        {/* врач нажимает звезду и ставит или снимает лайк, гость только видит счётчик */}
        <button
          className={`feed__like ${degree.isLiked ? 'feed__like--active' : ''}`}
          type="button"
          title="В избранном у врачей"
          disabled={!isAuthenticated || loading}
          onClick={handleLike}
        >
          <svg
            className="feed__like-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21Z"
              fill="currentColor"
            />
          </svg>
          <span className="feed__like-count">{degree.likesCount}</span>
        </button>
        <button
          className="feed__next"
          type="button"
          title="Следующая степень"
          aria-label="Следующая степень"
          disabled={loading}
          onClick={handleNext}
        >
          <svg
            className="feed__next-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </button>
      </aside>

      {/* снизу: название и описание с «… ещё» */}
      <div className="feed__bottom">
        <h1 className="feed__title">{degree.degreeName}</h1>
        <div
          className={`feed__description ${isDescriptionOpen ? 'feed__description--open' : ''}`}
          onClick={() =>
            setOpenDescriptionId(isDescriptionOpen ? undefined : degree.id)
          }
        >
          <p className="feed__description-text">
            <span className="feed__description-toggle" />
            {degree.description}
          </p>
        </div>
      </div>
    </section>
  );
};
