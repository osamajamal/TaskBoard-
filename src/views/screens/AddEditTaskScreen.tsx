import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { createTask, updateTask } from '../../viewmodels/tasksSlice';
import { AppDispatch, RootState } from '../../store';
import { getColors } from '../../theme/colors';
import { validateTaskTitle } from '../../utils/validation';
import { verticalScale } from 'react-native-size-matters';
import { RootStackParamList } from '../../navigation/AppNavigator';
import Header from '../components/Header';
import Input from '../components/Input';
import TextArea from '../components/TextArea';
import Checkbox from '../components/Checkbox';
import Button from '../components/Button';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AddEditTask'
>;
type AddEditTaskRouteProp = RouteProp<RootStackParamList, 'AddEditTask'>;

const AddEditTaskScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<AddEditTaskRouteProp>();
  const dispatch = useDispatch<AppDispatch>();

  const { taskId } = route.params;
  const isEditing = taskId !== undefined;

  const task = useSelector((state: RootState) =>
    taskId ? state.tasks.tasks.find(t => t.id === taskId) : null,
  );
  const isDark = useSelector((state: RootState) => state.theme.isDark);
  const colors = getColors(isDark);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);
  const [titleError, setTitleError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setCompleted(task.completed);
    }
  }, [task]);

  const handleSubmit = async () => {
    setTitleError('');

    if (!validateTaskTitle(title)) {
      setTitleError('Title is required and must be less than 100 characters');
      return;
    }

    setIsSubmitting(true);

    try {
      if (isEditing && taskId) {
        await dispatch(
          updateTask({
            id: taskId,
            payload: { title, description, completed },
          }),
        ).unwrap();
        Alert.alert('Success', 'Task updated successfully');
      } else {
        await dispatch(createTask({ title, description, completed })).unwrap();
        Alert.alert('Success', 'Task created successfully');
      }
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Error', error || 'Failed to save task');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Header
        title={isEditing ? 'Edit Task' : 'New Task'}
        colors={colors}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.form}>
          <Input
            label="Title"
            colors={colors}
            placeholder="Enter task title"
            value={title}
            onChangeText={setTitle}
            error={titleError}
            required
            autoFocus={!isEditing}
          />

          <TextArea
            label="Description"
            colors={colors}
            placeholder="Enter task description (optional)"
            value={description}
            onChangeText={setDescription}
            height={120}
          />

          <View style={styles.checkboxContainer}>
            <Checkbox
              label="Mark as completed"
              checked={completed}
              onToggle={() => setCompleted(!completed)}
              colors={colors}
            />
          </View>

          <Button
            title={isEditing ? 'Update Task' : 'Create Task'}
            onPress={handleSubmit}
            colors={colors}
            loading={isSubmitting}
            disabled={isSubmitting}
            style={styles.submitButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  form: {
    paddingHorizontal: 16,
    paddingBottom: verticalScale(100),
  },
  checkboxContainer: {
    marginTop: verticalScale(10),
    marginBottom: verticalScale(20),
  },
  submitButton: {
    marginTop: verticalScale(10),
  },
});

export default AddEditTaskScreen;
