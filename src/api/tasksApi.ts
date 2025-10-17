import axiosInstance from './axiosConfig';
import {
  Task,
  TasksResponse,
  CreateTaskPayload,
  UpdateTaskPayload,
} from '../models/Task';

export const tasksApi = {
  getTasks: async (
    page: number = 1,
    limit: number = 10,
  ): Promise<TasksResponse> => {
    const response = await axiosInstance.get<TasksResponse>('/tasks', {
      params: { page, limit },
    });
    return response.data;
  },

  createTask: async (payload: CreateTaskPayload): Promise<Task> => {
    const response = await axiosInstance.post<Task>('/tasks', payload);
    return response.data;
  },

  updateTask: async (id: number, payload: UpdateTaskPayload): Promise<Task> => {
    const response = await axiosInstance.put<Task>(`/tasks/${id}`, payload);
    return response.data;
  },

  deleteTask: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/tasks/${id}`);
  },
};
