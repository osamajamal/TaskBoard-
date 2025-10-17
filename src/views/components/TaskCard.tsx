import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '../../models/Task';
import { ThemeColors } from '../../theme/colors';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

interface TaskCardProps {
  task: Task;
  colors: ThemeColors;
  onPress: () => void;
}

const TaskCard: React.FC<TaskCardProps> = React.memo(
  ({ task, colors, onPress }) => {
    return (
      <TouchableOpacity
        style={[
          styles.container,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text
              style={[
                styles.title,
                { color: colors.text },
                task.completed && styles.completedText,
              ]}
              numberOfLines={1}
            >
              {task.title}
            </Text>
            {task.completed && (
              <View style={[styles.badge, { backgroundColor: colors.success }]}>
                <Text style={styles.badgeText}>✓</Text>
              </View>
            )}
          </View>
        </View>

        {task.description ? (
          <Text
            style={[styles.description, { color: colors.textSecondary }]}
            numberOfLines={2}
          >
            {task.description}
          </Text>
        ) : null}

        <View style={styles.footer}>
          <Text style={[styles.status, { color: colors.textTertiary }]}>
            ID: #{task.id}
          </Text>
          <Text
            style={[
              styles.statusBadge,
              {
                color: task.completed ? colors.success : colors.warning,
              },
            ]}
          >
            {task.completed ? 'Completed' : 'Pending'}
          </Text>
        </View>
      </TouchableOpacity>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    borderRadius: moderateScale(12),
    padding: scale(16),
    marginHorizontal: scale(16),
    marginVertical: verticalScale(8),
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    marginBottom: verticalScale(8),
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  badge: {
    width: scale(24),
    height: scale(24),
    borderRadius: scale(12),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: scale(8),
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: moderateScale(14),
    fontWeight: 'bold',
  },
  description: {
    fontSize: moderateScale(14),
    marginBottom: verticalScale(12),
    lineHeight: moderateScale(20),
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  status: {
    fontSize: moderateScale(12),
  },
  statusBadge: {
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
});

export default TaskCard;
