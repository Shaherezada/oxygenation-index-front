import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdaptiveLayout } from './components/AdaptiveLayout';
import { OxygenationDegreesGridPage } from './pages/OxygenationDegreesGridPage';
import { OxygenationDegreeFeedPage } from './pages/OxygenationDegreeFeedPage';
import { OxygenationDegreeDraftPage } from './pages/OxygenationDegreeDraftPage';
import { DoctorLoginPage } from './pages/DoctorLoginPage';
import { ROUTES } from './Routes';

function App() {
  return (
    // basename - путь приложения в GitHub Pages, роутер подставляет его сам
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        {/* общий адаптивный макет с нижней панелью вокруг всех четырёх страниц */}
        <Route element={<AdaptiveLayout />}>
          <Route path={ROUTES.GRID} element={<OxygenationDegreesGridPage />} />
          <Route
            path={`${ROUTES.FEED}/:id`}
            element={<OxygenationDegreeFeedPage />}
          />
          <Route path={ROUTES.DRAFT} element={<OxygenationDegreeDraftPage />} />
          <Route path={ROUTES.LOGIN} element={<DoctorLoginPage />} />
        </Route>
        {/* корень и любой другой адрес ведут на плитку */}
        <Route path="*" element={<Navigate to={ROUTES.GRID} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
