import { configureStore } from '@reduxjs/toolkit';
import auth from './authSlice';
import theme from './themeSlice';
import items from './itemsSlice';

export const store = configureStore({
  reducer: { auth, theme, items }
});

export type RootState = ReturnType<typeof store.getState>;