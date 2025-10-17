import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemeColors } from '../../theme/colors';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

interface HeaderProps {
  title: string;
  colors: ThemeColors;
  onBackPress?: () => void;
  rightIcon?: string;
  onRightPress?: () => void;
  showBack?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  title,
  colors,
  onBackPress,
  rightIcon,
  onRightPress,
  showBack = true,
}) => {
  return (
    <View style={styles.header}>
      {showBack ? (
        <TouchableOpacity
          style={[styles.iconButton, { backgroundColor: colors.surface }]}
          onPress={onBackPress}
        >
          <Text style={styles.iconText}>←</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}

      <Text
        style={[styles.headerTitle, { color: colors.text }]}
        numberOfLines={1}
      >
        {title}
      </Text>

      {rightIcon && onRightPress ? (
        <TouchableOpacity
          style={[styles.iconButton, { backgroundColor: colors.surface }]}
          onPress={onRightPress}
        >
          <Text style={styles.iconText}>{rightIcon}</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(16),
  },
  iconButton: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: moderateScale(20),
  },
  headerTitle: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: scale(8),
  },
  placeholder: {
    width: scale(40),
  },
});

export default Header;
