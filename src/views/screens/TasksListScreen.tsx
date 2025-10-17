import React, { useEffect, useCallback, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  fetchTasks,
  refreshTasks,
  setFilter,
} from '../../viewmodels/tasksSlice';
import { logout } from '../../viewmodels/authSlice';
import { toggleTheme } from '../../viewmodels/themeSlice';
import { AppDispatch, RootState } from '../../store';
import { Task, TaskFilter } from '../../models/Task';
import { getColors } from '../../theme/colors';
import TaskCard from '../components/TaskCard';
import { LoadingState, EmptyState, ErrorState } from '../components/States';
import FilterBar from '../components/FilterBar';
import FloatingActionButton from '../components/FloatingActionButton';
import IconButton from '../components/IconButton';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { RootStackParamList } from '../../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'TasksList'
>;

const TasksListScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useDispatch<AppDispatch>();

  const { tasks, isLoading, isRefreshing, error, filter } = useSelector(
    (state: RootState) => state.tasks,
  );
  const isDark = useSelector((state: RootState) => state.theme.isDark);
  const colors = getColors(isDark);

  useEffect(() => {
    dispatch(fetchTasks({ page: 1, limit: 10 }));
  }, [dispatch]);

  const handleRefresh = useCallback(() => {
    dispatch(refreshTasks());
  }, [dispatch]);

  const handleRetry = useCallback(() => {
    dispatch(fetchTasks({ page: 1, limit: 10 }));
  }, [dispatch]);

  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  const handleThemeToggle = useCallback(() => {
    dispatch(toggleTheme());
  }, [dispatch]);

  const handleFilterChange = useCallback(
    (newFilter: TaskFilter) => {
      dispatch(setFilter(newFilter));
    },
    [dispatch],
  );

  const filteredTasks = useMemo(() => {
    if (filter === 'all') return tasks;
    if (filter === 'completed') return tasks.filter(task => task.completed);
    return tasks.filter(task => !task.completed);
  }, [tasks, filter]);

  const renderTask = useCallback(
    ({ item }: { item: Task }) => (
      <TaskCard
        task={item}
        colors={colors}
        onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
      />
    ),
    [colors, navigation],
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          My Tasks
        </Text>
        <View style={styles.headerActions}>
          <IconButton
            icon={isDark ? 'Drakk ☀️' : ' light 🌙'}
            onPress={handleThemeToggle}
            colors={colors}
          />
          <IconButton icon="🚪" onPress={handleLogout} colors={colors} />
        </View>
      </View>

      <FilterBar
        activeFilter={filter}
        onFilterChange={handleFilterChange}
        colors={colors}
      />
    </View>
  );

  if (isLoading && tasks.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {renderHeader()}
        <LoadingState colors={colors} />
      </View>
    );
  }

  if (error && tasks.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {renderHeader()}
        <ErrorState colors={colors} error={error} onRetry={handleRetry} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={filteredTasks}
        renderItem={renderTask}
        keyExtractor={item => item.id.toString()}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <EmptyState
            colors={colors}
            message={filter === 'all' ? 'No tasks yet' : `No ${filter} tasks`}
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
        contentContainerStyle={filteredTasks.length === 0 && styles.emptyList}
      />

      <FloatingActionButton
        onPress={() =>
          navigation.navigate('AddEditTask', { taskId: undefined })
        }
        colors={colors}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(16),
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    marginBottom: verticalScale(16),
  },
  headerTitle: {
    fontSize: moderateScale(28),
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
    gap: scale(8),
  },
  emptyList: {
    flexGrow: 1,
  },
});

export default TasksListScreen;
