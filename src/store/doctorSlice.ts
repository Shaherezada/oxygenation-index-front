import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { DoctorResponseDto } from '../api/Api';

// Состояние интерфейса: гость или вошедший врач.
// Хранится только в Redux (оперативная память): по F5 сбрасывается в гостя,
// хотя кука sessionId в браузере остаётся
interface DoctorState {
  isAuthenticated: boolean;
  login: string;
  fullName: string;
}

const initialState: DoctorState = {
  isAuthenticated: false,
  login: '',
  fullName: '',
};

// Вход и выход выполняются вручную через axios (modules/doctorsApi.ts),
// без thunk: компонент сам кладёт результат в Redux этими действиями
const doctorSlice = createSlice({
  name: 'doctor',
  initialState,
  reducers: {
    // после успешного входа: интерфейс врача
    setDoctor(state, action: PayloadAction<DoctorResponseDto>) {
      state.isAuthenticated = true;
      state.login = action.payload.login;
      state.fullName = action.payload.fullName;
    },
    // после выхода: снова интерфейс гостя
    resetDoctor() {
      return initialState;
    },
  },
});

export const { setDoctor, resetDoctor } = doctorSlice.actions;
export default doctorSlice.reducer;
