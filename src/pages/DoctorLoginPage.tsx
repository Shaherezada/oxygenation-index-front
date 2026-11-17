import { useState } from 'react';
import type { FC, FormEvent } from 'react';
import { Button, Form, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { loginDoctor } from '../modules/doctorsApi';
import { ROUTES } from '../Routes';
import { useAppDispatch } from '../store';
import { setDoctor } from '../store/doctorSlice';

// Вход врача: запрос через axios без thunk, результат вручную кладём в Redux
export const DoctorLoginPage: FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  // своё состояние загрузки: вход не идёт через store степеней
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  // событие кнопки «Войти»
  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setIsError(false);
    try {
      const doctor = await loginDoctor(login, password);
      dispatch(setDoctor(doctor)); // интерфейс врача на всех страницах
      navigate(ROUTES.GRID);
    } catch {
      setIsError(true); // 401 - неверный логин или пароль
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="doctor-login">
      <h1 className="grid-page__title">Вход врача</h1>
      <Form className="degree-draft__form" onSubmit={handleLogin}>
        <Form.Group controlId="login">
          <Form.Label>Логин</Form.Label>
          <Form.Control
            value={login}
            onChange={(event) => setLogin(event.target.value)}
            autoComplete="username"
            required
          />
        </Form.Group>
        <Form.Group controlId="password">
          <Form.Label>Пароль</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </Form.Group>
        {isError && (
          <p className="doctor-login__error">Неверный логин или пароль</p>
        )}
        <Button type="submit" disabled={loading}>
          {loading && <Spinner animation="border" size="sm" />} Войти
        </Button>
      </Form>
    </section>
  );
};
