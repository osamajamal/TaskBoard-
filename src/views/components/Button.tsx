import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { ThemeColors } from '../../theme/colors';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

interface ButtonProps {
  title: string;
  onPress: () => void;
  colors: ThemeColors;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'danger' | 'success' | 'warning';
  style?: any;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  colors,
  disabled = false,
  loading = false,
  variant = 'primary',
  style,
}) => {
  const getBackgroundColor = () => {
    switch (variant) {
      case 'danger':
        return colors.danger;
      case 'success':
        return colors.success;
      case 'warning':
        return colors.warning;
      default:
        return colors.primary;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: getBackgroundColor() },
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={styles.buttonText}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: verticalScale(50),
    borderRadius: moderateScale(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.6,
  },
});

export default Button;
