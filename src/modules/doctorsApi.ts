import axios from 'axios';
import type { DoctorResponseDto } from '../api/Api';

// Вход и выход врача - обычный axios без кодогенерации и thunk.
// Ответ компонент сам передаёт в Redux (setDoctor / resetDoctor).
// Куку sessionId браузер сохраняет и отправляет сам: адрес тот же, через прокси

// POST /api/doctors/login - вход, в ответе id, login и fullName врача
export const loginDoctor = async (
  login: string,
  password: string,
): Promise<DoctorResponseDto> => {
  const response = await axios.post<DoctorResponseDto>('/api/doctors/login', {
    login,
    password,
  });
  return response.data;
};

// POST /api/doctors/logout - выход, сессия в Redis удаляется
export const logoutDoctor = async (): Promise<void> => {
  await axios.post('/api/doctors/logout');
};
