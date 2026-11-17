import type { FC } from 'react';
import { Spinner } from 'react-bootstrap';
import { Outlet } from 'react-router-dom';
import { useAppSelector } from '../store';
import { OxygenationTabBar } from './OxygenationTabBar';

// Рамка телефона 390 x 844: сверху текущая страница, снизу панель из 4 пунктов.
// Outlet - место, куда роутер подставляет страницу по адресу
export const PhoneLayout: FC = () => {
  // идёт запрос к веб-сервису (pending любого thunk)
  const loading = useAppSelector((state) => state.oxygenationDegrees.loading);

  return (
    <main className="phone">
      <Outlet />
      <OxygenationTabBar />
      {/* пока ждём ответ: полупрозрачный слой со Spinner поверх всего экрана,
          он перехватывает нажатия, поэтому кнопки недоступны */}
      {loading && (
        <div className="loading-overlay">
          <Spinner animation="border" className="loading-overlay__spinner" />
        </div>
      )}
    </main>
  );
};
