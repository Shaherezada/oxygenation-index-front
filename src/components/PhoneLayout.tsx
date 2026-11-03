import type { FC } from 'react';
import { Outlet } from 'react-router-dom';
import { OxygenationTabBar } from './OxygenationTabBar';

// Рамка телефона 390 x 844: сверху текущая страница, снизу панель из 4 пунктов.
// Outlet - место, куда роутер подставляет страницу по адресу
export const PhoneLayout: FC = () => (
  <main className="phone">
    <Outlet />
    <OxygenationTabBar />
  </main>
);
