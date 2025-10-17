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

interface TextAreaProps extends TextInputProps {
  label: string;
  colors: ThemeColors;
  error?: string;
  height?: number;
}

const TextArea: React.FC<TextAreaProps> = ({
  label,
  colors,
  error,
  height = 120,
  ...textInputProps
}) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <TextInput
        style={[
          styles.textArea,
          {
            backgroundColor: colors.inputBackground,
            color: colors.text,
            borderColor: error ? colors.danger : colors.border,
            minHeight: verticalScale(height),
          },
        ]}
        placeholderTextColor={colors.placeholder}
        multiline
        textAlignVertical="top"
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
  textArea: {
    borderWidth: 1,
    borderRadius: moderateScale(12),
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(12),
    fontSize: moderateScale(16),
  },
  errorText: {
    fontSize: moderateScale(12),
    marginTop: verticalScale(4),
  },
});

export default TextArea;
