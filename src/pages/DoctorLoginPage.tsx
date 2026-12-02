import { useState } from 'react';
import type { FC, FormEvent } from 'react';
import axios from 'axios';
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
  const [errorText, setErrorText] = useState('');

  // событие кнопки «Войти»
  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setErrorText('');
    try {
      const doctor = await loginDoctor(login, password);
      dispatch(setDoctor(doctor)); // интерфейс врача на всех страницах
      navigate(ROUTES.GRID);
    } catch (error) {
      // 401 отвечает веб-сервис; в GitHub Pages веб-сервиса нет
      setErrorText(
        axios.isAxiosError(error) && error.response?.status === 401
          ? 'Неверный логин или пароль'
          : 'Веб-сервис недоступен, вход невозможен',
      );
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
        {errorText && <p className="doctor-login__error">{errorText}</p>}
        <Button type="submit" disabled={loading}>
          {loading && <Spinner animation="border" size="sm" />} Войти
        </Button>
      </Form>
    </section>
  );
};
