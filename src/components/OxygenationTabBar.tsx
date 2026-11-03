import type { FC } from 'react';
import { Nav } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES, ROUTE_LABELS } from '../Routes';
import { getOxygenationDegrees } from '../modules/oxygenationDegreesApi';

// Нижняя панель из 4 пунктов. В ЛР5 работают только лента и плитка,
// добавление и вход недоступны до авторизации (ЛР6)
export const OxygenationTabBar: FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // активный пункт определяется по текущему адресу
  const isFeed = location.pathname.startsWith(ROUTES.FEED);
  const isGrid = location.pathname === ROUTES.GRID;

  // лента без id не открывается, поэтому вкладка ведёт на первую степень списка
  const goToFeed = async () => {
    const degrees = await getOxygenationDegrees();
    if (degrees.length) {
      navigate(`${ROUTES.FEED}/${degrees[0].id}`);
    }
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

      <Nav.Link as="button" className="tab-bar__item" disabled>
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

      <Nav.Link as="button" className="tab-bar__item" disabled>
        {/* дверь со стрелкой */}
        <svg className="tab-bar__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
        </svg>
        <span className="tab-bar__label">{ROUTE_LABELS.LOGIN}</span>
      </Nav.Link>
    </Nav>
  );
};
