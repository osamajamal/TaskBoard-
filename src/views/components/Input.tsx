import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import { ThemeColors } from '../../theme/colors';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

interface InputProps extends TextInputProps {
  label: string;
  colors: ThemeColors;
  error?: string;
  required?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  colors,
  error,
  required = false,
  ...textInputProps
}) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>
        {label}
        {required && <Text style={{ color: colors.danger }}> *</Text>}
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.inputBackground,
            color: colors.text,
            borderColor: error ? colors.danger : colors.border,
          },
        ]}
        placeholderTextColor={colors.placeholder}
        {...textInputProps}
      />
      {error ? (
        <Text style={[styles.errorText, { color: colors.danger }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: verticalScale(20),
  },
  label: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    marginBottom: verticalScale(8),
  },
  input: {
    height: verticalScale(50),
    borderWidth: 1,
    borderRadius: moderateScale(12),
    paddingHorizontal: scale(16),
    fontSize: moderateScale(16),
  },
  errorText: {
    fontSize: moderateScale(12),
    marginTop: verticalScale(4),
  },
});

export default Input;
