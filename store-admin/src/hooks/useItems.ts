import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import type { Item } from '../types';

export const itemsKey = ['items'] as const;

export function useItems() {
  return useQuery({
    queryKey: itemsKey,
    queryFn: () => api.get<Item[]>('/items'),
  });
}

export function useUpdateItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: number; patch: Partial<Item> }) =>
      api.patch<Item>(`/items/${id}`, patch),
    onMutate: async ({ id, patch }) => {
      await qc.cancelQueries({ queryKey: itemsKey });
      const prev = qc.getQueryData<Item[]>(itemsKey);
      qc.setQueryData<Item[]>(itemsKey, (old = []) =>
        old.map((it) => (it.id === id ? { ...it, ...patch } : it))
      );
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.prev) qc.setQueryData(itemsKey, ctx.prev);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: itemsKey }),
  });
}

export function useAddItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item: Omit<Item, 'id'>) => api.post<Item>('/items', item),
    onSuccess: () => qc.invalidateQueries({ queryKey: itemsKey }),
  });
}

export function useDeleteItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.delete(`/items/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: itemsKey }),
  });
}
