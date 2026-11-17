import type { FC } from 'react';
import { Nav } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { LOGOUT_LABEL, ROUTES, ROUTE_LABELS } from '../Routes';
import { logoutDoctor } from '../modules/doctorsApi';
import { useAppDispatch, useAppSelector } from '../store';
import { resetDoctor } from '../store/doctorSlice';
import {
  getOxygenationDegreesList,
  resetMaxPfRatio,
} from '../store/oxygenationDegreesSlice';

// Нижняя панель из 4 пунктов. Гостю «Добавление» недоступно,
// после входа вместо «Вход» показан «Выход»
export const OxygenationTabBar: FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(
    (state) => state.doctor.isAuthenticated,
  );

  // активный пункт определяется по текущему адресу
  const isFeed = location.pathname.startsWith(ROUTES.FEED);
  const isDraft = location.pathname === ROUTES.DRAFT;
  const isGrid = location.pathname === ROUTES.GRID;
  const isLogin = location.pathname === ROUTES.LOGIN;

  // лента без id не открывается, поэтому вкладка ведёт на первую степень списка
  const goToFeed = async () => {
    const degrees = await dispatch(getOxygenationDegreesList()).unwrap();
    if (degrees.length) {
      navigate(`${ROUTES.FEED}/${degrees[0].id}`);
    }
  };

  // событие кнопки «Выход»: запрос через axios, затем вручную меняем Redux
  const handleLogout = async () => {
    try {
      await logoutDoctor();
    } catch {
      // сессия уже истекла (401) - врач всё равно выходит из интерфейса
    }
    dispatch(resetDoctor()); // интерфейс гостя
    dispatch(resetMaxPfRatio()); // фильтр врача сбрасывается
    navigate(ROUTES.GRID);
    dispatch(getOxygenationDegreesList()); // плитка гостя без признаков врача
  };

  return (
    <Nav className="tab-bar">
      <Nav.Link
        as="button"
        className="tab-bar__item"
        active={isFeed}
        onClick={goToFeed}
      >
        {/* кардиограмма */}
        <svg className="tab-bar__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 12h3l2-5 3 10 3-14 3 9h6" />
        </svg>
        <span className="tab-bar__label">{ROUTE_LABELS.FEED}</span>
      </Nav.Link>

      <Nav.Link
        as="button"
        className="tab-bar__item"
        active={isDraft}
        disabled={!isAuthenticated}
        onClick={() => navigate(ROUTES.DRAFT)}
      >
        {/* плюс */}
        <svg className="tab-bar__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
        <span className="tab-bar__label">{ROUTE_LABELS.DRAFT}</span>
      </Nav.Link>

      <Nav.Link
        as="button"
        className="tab-bar__item"
        active={isGrid}
        onClick={() => navigate(ROUTES.GRID)}
      >
        {/* сетка 2 на 2 */}
        <svg className="tab-bar__icon" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
        <span className="tab-bar__label">{ROUTE_LABELS.GRID}</span>
      </Nav.Link>

      {isAuthenticated ? (
        <Nav.Link as="button" className="tab-bar__item" onClick={handleLogout}>
          {/* дверь, стрелка наружу */}
          <svg className="tab-bar__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
          </svg>
          <span className="tab-bar__label">{LOGOUT_LABEL}</span>
        </Nav.Link>
      ) : (
        <Nav.Link
          as="button"
          className="tab-bar__item"
          active={isLogin}
          onClick={() => navigate(ROUTES.LOGIN)}
        >
          {/* дверь, стрелка внутрь */}
          <svg className="tab-bar__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
          </svg>
          <span className="tab-bar__label">{ROUTE_LABELS.LOGIN}</span>
        </Nav.Link>
      )}
    </Nav>
  );
};
