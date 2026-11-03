import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { PfRatioFilter } from '../components/PfRatioFilter';
import { OxygenationDegreeCard } from '../components/OxygenationDegreeCard';
import { getOxygenationDegrees } from '../modules/oxygenationDegreesApi';
import type { OxygenationDegreeCard as OxygenationDegreeCardData } from '../modules/oxygenationDegreesApi';
import { ROUTES } from '../Routes';

// Плитка степеней оксигенации с фильтром по индексу PaO2/FiO2
export const OxygenationDegreesGridPage: FC = () => {
  // положение слайдера; по умолчанию максимум шкалы - видны все степени
  const [maxPfRatio, setMaxPfRatio] = useState(500);
  // карточки, которые сейчас показаны
  const [degrees, setDegrees] = useState<OxygenationDegreeCardData[]>([]);
  const navigate = useNavigate();

  // монтирование: после первой отрисовки загружаем все степени
  useEffect(() => {
    getOxygenationDegrees().then((result) => setDegrees(result));
  }, []);

  // событие кнопки «Найти»: список заменяется отфильтрованным
  const handleSearch = () => {
    getOxygenationDegrees(maxPfRatio).then((result) => setDegrees(result));
  };

  return (
    <section className="grid-page">
      <header className="grid-page__header">
        <h1 className="grid-page__title">Степени оксигенации</h1>
        <PfRatioFilter
          value={maxPfRatio}
          setValue={setMaxPfRatio}
          onSubmit={handleSearch}
        />
      </header>

      {!degrees.length ? (
        <p className="grid-page__empty">Степеней с таким индексом не найдено</p>
      ) : (
        <div className="grid">
          {degrees.map((degree) => (
            <OxygenationDegreeCard
              key={degree.id}
              {...degree}
              onClick={() => navigate(`${ROUTES.FEED}/${degree.id}`)}
            />
          ))}
        </div>
      )}
    </section>
  );
};
