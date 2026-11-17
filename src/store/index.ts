import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import doctorReducer from './doctorSlice';
import oxygenationDegreesReducer from './oxygenationDegreesSlice';

// Единое хранилище приложения из двух слайсов.
// configureStore сам подключает middleware redux-thunk
export const store = configureStore({
  reducer: {
    doctor: doctorReducer,
    oxygenationDegrees: oxygenationDegreesReducer,
  },
});

// типы всего состояния и функции dispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// хуки с нашими типами: dispatch понимает thunk, selector знает RootState
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
