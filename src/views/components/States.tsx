import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { ThemeColors } from '../../theme/colors';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

interface LoadingStateProps {
  colors: ThemeColors;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ colors }) => (
  <View style={styles.centerContainer}>
    <ActivityIndicator size="large" color={colors.primary} />
    <Text style={[styles.messageText, { color: colors.textSecondary }]}>
      Loading tasks...
    </Text>
  </View>
);

interface EmptyStateProps {
  colors: ThemeColors;
  message?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  colors,
  message = 'No tasks found',
}) => (
  <View style={styles.centerContainer}>
    <Text style={styles.emptyIcon}>📋</Text>
    <Text style={[styles.emptyTitle, { color: colors.text }]}>{message}</Text>
    <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
      Create your first task to get started
    </Text>
  </View>
);

interface ErrorStateProps {
  colors: ThemeColors;
  error: string;
  onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  colors,
  error,
  onRetry,
}) => (
  <View style={styles.centerContainer}>
    <Text style={styles.errorIcon}>⚠️</Text>
    <Text style={[styles.errorTitle, { color: colors.text }]}>
      Something went wrong
    </Text>
    <Text style={[styles.errorMessage, { color: colors.textSecondary }]}>
      {error}
    </Text>
    <TouchableOpacity
      style={[styles.retryButton, { backgroundColor: colors.primary }]}
      onPress={onRetry}
    >
      <Text style={styles.retryButtonText}>Try Again</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(24),
  },
  messageText: {
    fontSize: moderateScale(14),
    marginTop: verticalScale(12),
  },
  emptyIcon: {
    fontSize: moderateScale(64),
    marginBottom: verticalScale(16),
  },
  emptyTitle: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    marginBottom: verticalScale(8),
  },
  emptySubtitle: {
    fontSize: moderateScale(14),
    textAlign: 'center',
  },
  errorIcon: {
    fontSize: moderateScale(64),
    marginBottom: verticalScale(16),
  },
  errorTitle: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    marginBottom: verticalScale(8),
  },
  errorMessage: {
    fontSize: moderateScale(14),
    textAlign: 'center',
    marginBottom: verticalScale(24),
  },
  retryButton: {
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
});
