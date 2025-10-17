import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = '@taskboard_token';
const THEME_KEY = '@taskboard_theme';

export const saveToken = async (token: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  } catch (error) {
    console.error('Error saving token:', error);
  }
};

export const getToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(TOKEN_KEY);
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};

export const clearToken = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(TOKEN_KEY);
  } catch (error) {
    console.error('Error clearing token:', error);
  }
};

export const saveTheme = async (theme: 'light' | 'dark'): Promise<void> => {
  try {
    await AsyncStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

export const getTheme = async (): Promise<'light' | 'dark' | null> => {
  try {
    const theme = await AsyncStorage.getItem(THEME_KEY);
    return theme as 'light' | 'dark' | null;
  } catch (error) {
    console.error('Error getting theme:', error);
    return null;
  }
};
