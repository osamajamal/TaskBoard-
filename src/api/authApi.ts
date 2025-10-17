import axiosInstance from './axiosConfig';
import { LoginPayload, LoginResponse } from '../models/User';

export const authApi = {
  login: async (credentials: LoginPayload): Promise<LoginResponse> => {
    const response = await axiosInstance.post<LoginResponse>(
      '/auth/login',
      credentials,
    );
    return response.data;
  },
};
