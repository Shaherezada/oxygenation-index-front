import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getOxygenationDegreeFeed } from '../modules/oxygenationDegreesApi';
import type { OxygenationDegreeFeed } from '../modules/oxygenationDegreesApi';
import { DEFAULT_VIDEO } from '../modules/defaultMedia';
import { ROUTES } from '../Routes';

// Лента: одна степень на весь экран, кнопка «Далее» листает к следующей
export const OxygenationDegreeFeedPage: FC = () => {
  // id степени из адреса /oxygenation-degrees/feed/:id
  const { id } = useParams();
  const navigate = useNavigate();
  // undefined - ещё не загружена, null - степени с таким id нет
  const [degree, setDegree] = useState<OxygenationDegreeFeed | null>();
  // описание свёрнуто в две строки, по клику раскрывается целиком
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);

  // монтирование и каждая смена id в адресе: загружаем степень
  useEffect(() => {
    getOxygenationDegreeFeed(Number(id)).then((result) => {
      setDegree(result ?? null);
      setIsDescriptionOpen(false);
    });
  }, [id]);

  // событие кнопки «Далее»: следующая степень, меняется адрес
  const handleNext = async () => {
    const next = await getOxygenationDegreeFeed(Number(id), true);
    if (next) {
      navigate(`${ROUTES.FEED}/${next.id}`);
    }
  };

  if (degree === undefined) {
    return null;
  }

  if (degree === null) {
    return <p className="grid-page__empty">Степень оксигенации не найдена</p>;
  }

  return (
    <section className="feed">
      {/* key пересоздаёт тег video при смене степени, чтобы новое видео сразу запустилось;
          пустое поле videoUrl - видео по умолчанию из проекта */}
      <video
        key={degree.id}
        className="feed__video"
        src={degree.videoUrl || DEFAULT_VIDEO}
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
        <div className="feed__like" title="В избранном у врачей">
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
        </div>
        <button
          className="feed__next"
          type="button"
          title="Следующая степень"
          aria-label="Следующая степень"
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
          onClick={() => setIsDescriptionOpen((isOpen) => !isOpen)}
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
