import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, RootState, AppDispatch } from './src/store';
import { initializeAuth } from './src/viewmodels/authSlice';
import { initializeTheme } from './src/viewmodels/themeSlice';
import AppNavigator from './src/navigation/AppNavigator';
import { getColors } from './src/theme/colors';

const AppContent: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const isDark = useSelector((state: RootState) => state.theme.isDark);
  const isInitialized = useSelector(
    (state: RootState) => state.auth.isInitialized,
  );
  const colors = getColors(isDark);

  useEffect(() => {
    dispatch(initializeAuth());
    dispatch(initializeTheme());
  }, [dispatch]);

  if (!isInitialized) {
    return null;
  }

  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <AppNavigator />
    </>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;
