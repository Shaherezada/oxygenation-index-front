import {
  createAsyncThunk,
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
} from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { api } from '../api';
import type {
  OxygenationDegreeCardDto,
  OxygenationDegreeFeedDto,
  OxygenationDegreeResponseDto,
  LikeOxygenationDegreeDto,
  PublishOxygenationDegreeDto,
} from '../api/Api';
import {
  getOxygenationDegreeFeedMock,
  getOxygenationDegreesMock,
} from '../modules/oxygenationDegreesMock';
import type { AppDispatch, RootState } from './index';

// максимум шкалы слайдера: при нём видны все степени
export const MAX_PF_RATIO = 500;

// Все состояния домена степеней оксигенации
interface OxygenationDegreesState {
  maxPfRatio: number; // фильтр плитки, сохраняется при переходе между страницами
  degrees: OxygenationDegreeCardDto[]; // карточки плитки
  feedDegree: OxygenationDegreeFeedDto | null; // степень в ленте
  isFeedNotFound: boolean; // степени с id из адреса нет
  draft: OxygenationDegreeResponseDto | null; // черновик врача
  loading: boolean; // идёт запрос: кнопки заблокированы, крутится Spinner
}

const initialState: OxygenationDegreesState = {
  maxPfRatio: MAX_PF_RATIO,
  degrees: [],
  feedDegree: null,
  isFeedNotFound: false,
  draft: null,
  loading: false,
};

// createAsyncThunk с типами нашего store: getState() знает RootState
const createAppAsyncThunk = createAsyncThunk.withTypes<{
  state: RootState;
  dispatch: AppDispatch;
  rejectValue: number;
}>();

// Веб-сервис недоступен: ответа нет совсем, прокси вернул 5xx или ответил
// не веб-сервис. В GitHub Pages бэкенда нет, на /api отвечает сам GitHub:
// код 404 и страница HTML, а веб-сервис всегда отвечает в JSON
const isBackendUnavailable = (error: unknown) =>
  axios.isAxiosError(error) &&
  (!error.response ||
    error.response.status >= 500 ||
    String(error.response.headers['content-type']).includes('text/html'));

// код состояния ответа для rejected; 0 - ответа не было
const getStatus = (error: unknown) =>
  axios.isAxiosError(error) ? (error.response?.status ?? 0) : 0;

// ---------- 7 thunk: каждый вызывает сгенерированный метод веб-сервиса ----------

// 1. GET /api/oxygenation-degrees?maxPfRatio= - плитка, фильтр берётся из store
export const getOxygenationDegreesList = createAppAsyncThunk(
  'oxygenationDegrees/getOxygenationDegreesList',
  async (_: void, { getState, rejectWithValue }) => {
    const { maxPfRatio } = getState().oxygenationDegrees;
    try {
      const response = await api.oxygenationDegrees.getOxygenationDegrees({
        maxPfRatio,
      });
      return response.data;
    } catch (error) {
      // без бэкенда гость видит mock, врач - ошибку
      if (!getState().doctor.isAuthenticated && isBackendUnavailable(error)) {
        return getOxygenationDegreesMock(maxPfRatio);
      }
      return rejectWithValue(getStatus(error));
    }
  },
);

// 2. GET /api/oxygenation-degrees/feed/:id[?next=true] - лента
export const getOxygenationDegreeFeed = createAppAsyncThunk(
  'oxygenationDegrees/getOxygenationDegreeFeed',
  async (
    { id, next }: { id: number; next: boolean },
    { getState, rejectWithValue },
  ) => {
    try {
      const response = await api.oxygenationDegrees.getOxygenationDegreeFeed(
        id,
        { next: next ? 'true' : 'false' },
      );
      return response.data;
    } catch (error) {
      if (!getState().doctor.isAuthenticated && isBackendUnavailable(error)) {
        const degree = getOxygenationDegreeFeedMock(id, next);
        if (degree) {
          return degree;
        }
      }
      return rejectWithValue(getStatus(error));
    }
  },
);

// 3. GET /api/oxygenation-degrees/draft - черновик врача; 404 - черновика нет
export const getOxygenationDegreeDraft = createAppAsyncThunk(
  'oxygenationDegrees/getOxygenationDegreeDraft',
  async (_: void, { rejectWithValue }) => {
    try {
      const response = await api.oxygenationDegrees.getOxygenationDegreeDraft();
      return response.data;
    } catch (error) {
      return rejectWithValue(getStatus(error));
    }
  },
);

// 4. POST /api/oxygenation-degrees - черновик: название, фото и видео (form-data)
export const createOxygenationDegreeDraft = createAppAsyncThunk(
  'oxygenationDegrees/createOxygenationDegreeDraft',
  async (
    {
      degreeName,
      image,
      video,
    }: { degreeName: string; image?: File; video?: File },
    { rejectWithValue },
  ) => {
    try {
      // невыбранный файл не передаём совсем, иначе в форму уйдёт строка "undefined"
      const response = await api.oxygenationDegrees.createOxygenationDegree({
        degreeName,
        ...(image && { image }),
        ...(video && { video }),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(getStatus(error));
    }
  },
);

// 5. PUT /api/oxygenation-degrees/:id - публикация черновика
export const publishOxygenationDegree = createAppAsyncThunk(
  'oxygenationDegrees/publishOxygenationDegree',
  async (
    { id, ...fields }: { id: number } & PublishOxygenationDegreeDto,
    { rejectWithValue },
  ) => {
    try {
      const response = await api.oxygenationDegrees.publishOxygenationDegree(
        id,
        fields,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getStatus(error));
    }
  },
);

// 6. DELETE /api/oxygenation-degrees/:id - удаление своей степени
export const deleteOxygenationDegree = createAppAsyncThunk(
  'oxygenationDegrees/deleteOxygenationDegree',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.oxygenationDegrees.deleteOxygenationDegree(id);
      return id;
    } catch (error) {
      return rejectWithValue(getStatus(error));
    }
  },
);

// 7. POST /api/oxygenation-degrees/:id/like - лайк: 1 поставить, 0 отменить
export const likeOxygenationDegree = createAppAsyncThunk(
  'oxygenationDegrees/likeOxygenationDegree',
  async (
    { id, isLiked }: { id: number } & LikeOxygenationDegreeDto,
    { rejectWithValue },
  ) => {
    try {
      const response = await api.oxygenationDegrees.likeOxygenationDegree(id, {
        isLiked,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(getStatus(error));
    }
  },
);

// все 7 thunk домена: для общих pending, fulfilled и rejected
const OXYGENATION_DEGREES_THUNKS = [
  getOxygenationDegreesList,
  getOxygenationDegreeFeed,
  getOxygenationDegreeDraft,
  createOxygenationDegreeDraft,
  publishOxygenationDegree,
  deleteOxygenationDegree,
  likeOxygenationDegree,
] as const;

const oxygenationDegreesSlice = createSlice({
  name: 'oxygenationDegrees',
  initialState,
  // обычные редьюсеры: меняют состояние без запросов
  reducers: {
    // положение слайдера фильтра
    setMaxPfRatio(state, action: PayloadAction<number>) {
      state.maxPfRatio = action.payload;
    },
    // при выходе врача фильтр сбрасывается
    resetMaxPfRatio(state) {
      state.maxPfRatio = MAX_PF_RATIO;
    },
  },
  // редьюсеры для thunk: срабатывают после запроса, payload - ответ API
  extraReducers: (builder) => {
    builder
      .addCase(getOxygenationDegreesList.fulfilled, (state, action) => {
        state.degrees = action.payload;
      })
      .addCase(getOxygenationDegreeFeed.pending, (state) => {
        state.isFeedNotFound = false;
      })
      .addCase(getOxygenationDegreeFeed.fulfilled, (state, action) => {
        state.feedDegree = action.payload;
      })
      .addCase(getOxygenationDegreeFeed.rejected, (state) => {
        state.feedDegree = null;
        state.isFeedNotFound = true;
      })
      .addCase(getOxygenationDegreeDraft.fulfilled, (state, action) => {
        state.draft = action.payload;
      })
      .addCase(getOxygenationDegreeDraft.rejected, (state) => {
        state.draft = null;
      })
      .addCase(createOxygenationDegreeDraft.fulfilled, (state, action) => {
        state.draft = action.payload;
      })
      .addCase(publishOxygenationDegree.fulfilled, (state) => {
        state.draft = null;
      })
      .addCase(deleteOxygenationDegree.fulfilled, (state, action) => {
        state.degrees = state.degrees.filter(
          (degree) => degree.id !== action.payload,
        );
      })
      .addCase(likeOxygenationDegree.fulfilled, (state, action) => {
        state.feedDegree = action.payload;
      })
      // pending любого из 7 thunk: блокируем интерфейс
      .addMatcher(isPending(...OXYGENATION_DEGREES_THUNKS), (state) => {
        state.loading = true;
      })
      // ответ пришёл, успешный или с ошибкой: разблокируем
      .addMatcher(isFulfilled(...OXYGENATION_DEGREES_THUNKS), (state) => {
        state.loading = false;
      })
      .addMatcher(isRejected(...OXYGENATION_DEGREES_THUNKS), (state) => {
        state.loading = false;
      });
  },
});

export const { setMaxPfRatio, resetMaxPfRatio } =
  oxygenationDegreesSlice.actions;
export default oxygenationDegreesSlice.reducer;
