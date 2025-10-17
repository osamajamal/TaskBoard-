export const lightColors = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  danger: '#FF3B30',
  warning: '#FF9500',
  background: '#FFFFFF',
  surface: '#F2F2F7',
  card: '#FFFFFF',
  text: '#000000',
  textSecondary: '#8E8E93',
  textTertiary: '#C7C7CC',
  border: '#C6C6C8',
  divider: '#E5E5EA',
  inputBackground: '#F2F2F7',
  placeholder: '#C7C7CC',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.3)',
};

export const darkColors = {
  primary: '#0A84FF',
  secondary: '#5E5CE6',
  success: '#32D74B',
  danger: '#FF453A',
  warning: '#FF9F0A',
  background: '#000000',
  surface: '#1C1C1E',
  card: '#2C2C2E',
  text: '#FFFFFF',
  textSecondary: '#AEAEB2',
  textTertiary: '#636366',
  border: '#38383A',
  divider: '#38383A',
  inputBackground: '#1C1C1E',
  placeholder: '#636366',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

export type ThemeColors = typeof lightColors;

export const getColors = (isDark: boolean): ThemeColors => {
  return isDark ? darkColors : lightColors;
};
