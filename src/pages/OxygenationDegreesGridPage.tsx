import { useEffect } from 'react';
import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { PfRatioFilter } from '../components/PfRatioFilter';
import { OxygenationDegreeCard } from '../components/OxygenationDegreeCard';
import { ROUTES } from '../Routes';
import { useAppDispatch, useAppSelector } from '../store';
import {
  deleteOxygenationDegree,
  getOxygenationDegreesList,
  setMaxPfRatio,
} from '../store/oxygenationDegreesSlice';

// Плитка степеней оксигенации с фильтром по индексу PaO2/FiO2
export const OxygenationDegreesGridPage: FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  // фильтр, карточки и признак загрузки - из store
  const { maxPfRatio, degrees, loading } = useAppSelector(
    (state) => state.oxygenationDegrees,
  );
  const isAuthenticated = useAppSelector(
    (state) => state.doctor.isAuthenticated,
  );

  // монтирование: загружаем степени с фильтром, сохранённым в store
  useEffect(() => {
    dispatch(getOxygenationDegreesList());
  }, [dispatch]);

  return (
    <section className="grid-page">
      <header className="grid-page__header">
        <h1 className="grid-page__title">Степени оксигенации</h1>
        <PfRatioFilter
          value={maxPfRatio}
          setValue={(value) => dispatch(setMaxPfRatio(value))}
          onSubmit={() => dispatch(getOxygenationDegreesList())}
          disabled={loading}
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
              canDelete={isAuthenticated && degree.isCreator === 1}
              disabled={loading}
              onClick={() => navigate(`${ROUTES.FEED}/${degree.id}`)}
              onDelete={() => dispatch(deleteOxygenationDegree(degree.id))}
            />
          ))}
        </div>
      )}
    </section>
  );
};
