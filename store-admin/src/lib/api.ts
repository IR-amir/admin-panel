import axios from 'axios';
import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const client: AxiosInstance = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json' },
});

client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const raw = localStorage.getItem('user');
  if (raw) {
    try {
      const user = JSON.parse(raw) as { token?: string };
      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    } catch {
      /* ignore malformed json */
    }
  }
  return config;
});

export type ApiError = {
  message: string;
  status?: number;
  data?: unknown;
};

client.interceptors.response.use(
  (res) => res,
  (err: AxiosError) => {
    const status = err.response?.status;
    if (status === 401) {
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    const message =
      (err.response?.data as { message?: string } | undefined)?.message ??
      err.message ??
      'خطا در ارتباط با سرور';
    const apiError: ApiError = { message, status, data: err.response?.data };
    return Promise.reject(apiError);
  }
);

export const api = {
  get: <T>(path: string, params?: Record<string, unknown>) =>
    client.get<T>(path, { params }).then((r) => r.data),
  post: <T>(path: string, body: unknown) =>
    client.post<T>(path, body).then((r) => r.data),
  patch: <T>(path: string, body: unknown) =>
    client.patch<T>(path, body).then((r) => r.data),
  put: <T>(path: string, body: unknown) =>
    client.put<T>(path, body).then((r) => r.data),
  delete: (path: string) =>
    client.delete<void>(path).then(() => undefined),
};
