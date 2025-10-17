import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { updateTask, deleteTask } from '../../viewmodels/tasksSlice';
import { AppDispatch, RootState } from '../../store';
import { getColors } from '../../theme/colors';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { RootStackParamList } from '../../navigation/AppNavigator';
import Header from '../components/Header';
import Button from '../components/Button';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'TaskDetail'
>;
type TaskDetailRouteProp = RouteProp<RootStackParamList, 'TaskDetail'>;

const TaskDetailScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<TaskDetailRouteProp>();
  const dispatch = useDispatch<AppDispatch>();

  const { taskId } = route.params;
  const [isUpdating, setIsUpdating] = useState(false);

  const task = useSelector((state: RootState) =>
    state.tasks.tasks.find(t => t.id === taskId),
  );
  const isDark = useSelector((state: RootState) => state.theme.isDark);
  const colors = getColors(isDark);

  const handleToggleComplete = useCallback(async () => {
    if (!task) return;

    setIsUpdating(true);
    try {
      await dispatch(
        updateTask({
          id: task.id,
          payload: { completed: !task.completed },
        }),
      ).unwrap();
    } catch (error: any) {
      Alert.alert('Error', error || 'Failed to update task');
    } finally {
      setIsUpdating(false);
    }
  }, [task, dispatch]);

  const handleEdit = useCallback(() => {
    navigation.navigate('AddEditTask', { taskId: task?.id });
  }, [task, navigation]);

  const handleDelete = useCallback(() => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          if (!task) return;
          try {
            await dispatch(deleteTask(task.id)).unwrap();
            navigation.goBack();
          } catch (error: any) {
            Alert.alert('Error', error || 'Failed to delete task');
          }
        },
      },
    ]);
  }, [task, dispatch, navigation]);

  if (!task) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Header
          title="Task Not Found"
          colors={colors}
          onBackPress={() => navigation.goBack()}
          showBack={true}
        />
        <View style={styles.content}>
          <Text style={[styles.errorText, { color: colors.textSecondary }]}>
            This task could not be found.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title="Task Details"
        colors={colors}
        onBackPress={() => navigation.goBack()}
        rightIcon="✏️"
        onRightPress={handleEdit}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <View style={styles.statusBadgeContainer}>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: task.completed
                    ? colors.success + '20'
                    : colors.warning + '20',
                },
              ]}
            >
              <Text
                style={[
                  styles.statusBadgeText,
                  { color: task.completed ? colors.success : colors.warning },
                ]}
              >
                {task.completed ? '✓ Completed' : '⏱ Pending'}
              </Text>
            </View>
          </View>

          <Text style={[styles.title, { color: colors.text }]}>
            {task.title}
          </Text>

          {task.description ? (
            <View style={styles.descriptionContainer}>
              <Text
                style={[styles.sectionLabel, { color: colors.textSecondary }]}
              >
                Description
              </Text>
              <Text style={[styles.description, { color: colors.text }]}>
                {task.description}
              </Text>
            </View>
          ) : (
            <Text
              style={[styles.noDescription, { color: colors.textSecondary }]}
            >
              No description provided
            </Text>
          )}

          <View style={[styles.divider, { backgroundColor: colors.divider }]} />

          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
              Task ID:
            </Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>
              #{task.id}
            </Text>
          </View>
        </View>

        <Button
          title={task.completed ? 'Mark as Pending' : 'Mark as Completed'}
          onPress={handleToggleComplete}
          colors={colors}
          loading={isUpdating}
          disabled={isUpdating}
          variant={task.completed ? 'warning' : 'success'}
          style={styles.toggleButton}
        />

        <Button
          title="Delete Task"
          onPress={handleDelete}
          colors={colors}
          variant="danger"
          style={styles.deleteButton}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: scale(16),
  },
  card: {
    borderRadius: moderateScale(16),
    padding: scale(20),
    marginBottom: verticalScale(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusBadgeContainer: {
    marginBottom: verticalScale(16),
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(20),
  },
  statusBadgeText: {
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: 'bold',
    marginBottom: verticalScale(16),
  },
  descriptionContainer: {
    marginBottom: verticalScale(16),
  },
  sectionLabel: {
    fontSize: moderateScale(12),
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: verticalScale(8),
  },
  description: {
    fontSize: moderateScale(16),
    lineHeight: moderateScale(24),
  },
  noDescription: {
    fontSize: moderateScale(14),
    fontStyle: 'italic',
    marginBottom: verticalScale(16),
  },
  divider: {
    height: 1,
    marginVertical: verticalScale(16),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: moderateScale(14),
  },
  infoValue: {
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
  toggleButton: {
    marginBottom: verticalScale(12),
  },
  deleteButton: {
    marginBottom: verticalScale(24),
  },
  errorText: {
    fontSize: moderateScale(16),
    textAlign: 'center',
    marginTop: verticalScale(20),
  },
});

export default TaskDetailScreen;
