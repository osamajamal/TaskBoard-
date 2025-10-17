import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { saveTheme, getTheme } from '../utils/storage';

interface ThemeState {
  isDark: boolean;
}

const initialState: ThemeState = {
  isDark: false,
};

export const initializeTheme = createAsyncThunk(
  'theme/initialize',
  async () => {
    const theme = await getTheme();
    return theme === 'dark';
  },
);

export const toggleTheme = createAsyncThunk(
  'theme/toggle',
  async (_, { getState }) => {
    const state = getState() as { theme: ThemeState };
    const newTheme = !state.theme.isDark;
    await saveTheme(newTheme ? 'dark' : 'light');
    return newTheme;
  },
);

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(
        initializeTheme.fulfilled,
        (state, action: PayloadAction<boolean>) => {
          state.isDark = action.payload;
        },
      )
      .addCase(
        toggleTheme.fulfilled,
        (state, action: PayloadAction<boolean>) => {
          state.isDark = action.payload;
        },
      );
  },
});

export default themeSlice.reducer;
