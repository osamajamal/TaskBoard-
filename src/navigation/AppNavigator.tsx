import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

import LoginScreen from '../views/screens/LoginScreen';
import TasksListScreen from '../views/screens/TasksListScreen';
import TaskDetailScreen from '../views/screens/TaskDetailScreen';
import AddEditTaskScreen from '../views/screens/AddEditTaskScreen';

export type RootStackParamList = {
  Login: undefined;
  TasksList: undefined;
  TaskDetail: { taskId: number };
  AddEditTask: { taskId: number | undefined };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated,
  );

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        {!isAuthenticated ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="TasksList" component={TasksListScreen} />
            <Stack.Screen name="TaskDetail" component={TaskDetailScreen} />
            <Stack.Screen name="AddEditTask" component={AddEditTaskScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
