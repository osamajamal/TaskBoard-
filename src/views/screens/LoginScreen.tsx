import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../../viewmodels/authSlice';
import { AppDispatch, RootState } from '../../store';
import { validateEmail, validatePassword } from '../../utils/validation';
import { getColors } from '../../theme/colors';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import Input from '../components/Input';
import Button from '../components/Button';

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, error } = useSelector((state: RootState) => state.auth);
  const isDark = useSelector((state: RootState) => state.theme.isDark);
  const colors = getColors(isDark);

  useEffect(() => {
    if (error) {
      Alert.alert('Login Failed', error, [
        { text: 'OK', onPress: () => dispatch(clearError()) },
      ]);
    }
  }, [dispatch, error]);

  const handleLogin = async () => {
    setEmailError('');
    setPasswordError('');

    let isValid = true;

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      isValid = false;
    }

    if (!validatePassword(password)) {
      setPasswordError('Password must be at least 4 characters');
      isValid = false;
    }

    if (isValid) {
      await dispatch(login({ email, password }));
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>TaskBoard</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Sign in to manage your tasks
        </Text>

        <View style={styles.form}>
          <Input
            label="Email"
            colors={colors}
            placeholder="admin@example.com"
            value={email}
            onChangeText={setEmail}
            error={emailError}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Input
            label="Password"
            colors={colors}
            placeholder="Enter password"
            value={password}
            onChangeText={setPassword}
            error={passwordError}
            secureTextEntry
            autoCapitalize="none"
          />

          <Button
            title="Sign In"
            onPress={handleLogin}
            colors={colors}
            loading={isLoading}
            disabled={isLoading}
            style={styles.loginButton}
          />

          <Text style={[styles.hint, { color: colors.textSecondary }]}>
            Demo credentials: admin@example.com / 1234
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: scale(24),
  },
  title: {
    fontSize: moderateScale(32),
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: verticalScale(8),
  },
  subtitle: {
    fontSize: moderateScale(16),
    textAlign: 'center',
    marginBottom: verticalScale(40),
  },
  form: {
    width: '100%',
  },
  loginButton: {
    marginTop: verticalScale(10),
  },
  hint: {
    fontSize: moderateScale(12),
    textAlign: 'center',
    marginTop: verticalScale(16),
  },
});

export default LoginScreen;
