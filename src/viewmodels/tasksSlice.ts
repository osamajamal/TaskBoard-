import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { tasksApi } from '../api/tasksApi';
import {
  Task,
  TasksResponse,
  CreateTaskPayload,
  UpdateTaskPayload,
  TaskFilter,
} from '../models/Task';
import { getErrorMessage } from '../utils/validation';

interface TasksState {
  tasks: Task[];
  currentPage: number;
  totalPages: number;
  total: number;
  hasNext: boolean;
  hasPrev: boolean;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  filter: TaskFilter;
}

const initialState: TasksState = {
  tasks: [],
  currentPage: 1,
  totalPages: 1,
  total: 0,
  hasNext: false,
  hasPrev: false,
  isLoading: false,
  isRefreshing: false,
  error: null,
  filter: 'all',
};

export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (
    { page = 1, limit = 10 }: { page?: number; limit?: number },
    { rejectWithValue },
  ) => {
    try {
      const response = await tasksApi.getTasks(page, limit);
      return response;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const refreshTasks = createAsyncThunk(
  'tasks/refreshTasks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await tasksApi.getTasks(1, 10);
      return response;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (payload: CreateTaskPayload, { rejectWithValue }) => {
    try {
      const task = await tasksApi.createTask(payload);
      return task;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async (
    { id, payload }: { id: number; payload: UpdateTaskPayload },
    { rejectWithValue },
  ) => {
    try {
      const task = await tasksApi.updateTask(id, payload);
      return task;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (id: number, { rejectWithValue }) => {
    try {
      await tasksApi.deleteTask(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<TaskFilter>) => {
      state.filter = action.payload;
    },
    clearError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTasks.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        fetchTasks.fulfilled,
        (state, action: PayloadAction<TasksResponse>) => {
          state.isLoading = false;
          state.tasks = action.payload.data;
          state.currentPage = action.payload.meta.page;
          state.totalPages = action.payload.meta.totalPages;
          state.total = action.payload.meta.total;
          state.hasNext = action.payload.meta.hasNext;
          state.hasPrev = action.payload.meta.hasPrev;
        },
      )
      .addCase(fetchTasks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(refreshTasks.pending, state => {
        state.isRefreshing = true;
        state.error = null;
      })
      .addCase(
        refreshTasks.fulfilled,
        (state, action: PayloadAction<TasksResponse>) => {
          state.isRefreshing = false;
          state.tasks = action.payload.data;
          state.currentPage = action.payload.meta.page;
          state.totalPages = action.payload.meta.totalPages;
          state.total = action.payload.meta.total;
          state.hasNext = action.payload.meta.hasNext;
          state.hasPrev = action.payload.meta.hasPrev;
        },
      )
      .addCase(refreshTasks.rejected, (state, action) => {
        state.isRefreshing = false;
        state.error = action.payload as string;
      })
      .addCase(createTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.tasks.unshift(action.payload);
        state.total += 1;
      })
      .addCase(updateTask.fulfilled, (state, action: PayloadAction<Task>) => {
        const index = state.tasks.findIndex(
          task => task.id === action.payload.id,
        );
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(deleteTask.fulfilled, (state, action: PayloadAction<number>) => {
        state.tasks = state.tasks.filter(task => task.id !== action.payload);
        state.total -= 1;
      });
  },
});

export const { setFilter, clearError } = tasksSlice.actions;
export default tasksSlice.reducer;
