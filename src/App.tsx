import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PhoneLayout } from './components/PhoneLayout';
import { OxygenationDegreesGridPage } from './pages/OxygenationDegreesGridPage';
import { OxygenationDegreeFeedPage } from './pages/OxygenationDegreeFeedPage';
import { OxygenationDegreeDraftPage } from './pages/OxygenationDegreeDraftPage';
import { DoctorLoginPage } from './pages/DoctorLoginPage';
import { ROUTES } from './Routes';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* общая рамка телефона с нижней панелью вокруг всех четырёх страниц */}
        <Route element={<PhoneLayout />}>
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
