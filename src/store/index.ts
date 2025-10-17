import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../viewmodels/authSlice';
import tasksReducer from '../viewmodels/tasksSlice';
import themeReducer from '../viewmodels/themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: tasksReducer,
    theme: themeReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
