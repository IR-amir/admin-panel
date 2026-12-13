import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import type { UserItem, UserRole } from '../types';

export const usersKey = ['users'] as const;

export function useUsers() {
  return useQuery({
    queryKey: usersKey,
    queryFn: () => api.get<UserItem[]>('/users'),
  });
}

export function useChangeRole() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, role }: { id: number; role: UserRole }) =>
      api.patch<UserItem>(`/users/${id}`, { role }),
    onMutate: async ({ id, role }) => {
      await qc.cancelQueries({ queryKey: usersKey });
      const prev = qc.getQueryData<UserItem[]>(usersKey);
      qc.setQueryData<UserItem[]>(usersKey, (old = []) =>
        old.map((u) => (u.id === id ? { ...u, role } : u))
      );
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.prev) qc.setQueryData(usersKey, ctx.prev);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: usersKey }),
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.delete(`/users/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: usersKey }),
  });
}
