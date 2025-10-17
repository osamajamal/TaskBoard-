import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { ThemeColors } from '../../theme/colors';
import { scale, moderateScale } from 'react-native-size-matters';

interface IconButtonProps {
  icon: string;
  onPress: () => void;
  colors: ThemeColors;
  size?: number;
}

const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onPress,
  colors,
  size = 40,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: colors.surface,
          width: scale(size),
          height: scale(size),
          borderRadius: scale(size / 2),
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.icon}>{icon}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: moderateScale(20),
  },
});

export default IconButton;
