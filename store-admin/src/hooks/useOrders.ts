import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import type { Order, OrderStatus } from '../types';

export const ordersKey = ['orders'] as const;

export function useOrders() {
  return useQuery({
    queryKey: ordersKey,
    queryFn: () => api.get<Order[]>('/orders'),
  });
}

export function useChangeOrderStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: OrderStatus }) =>
      api.patch<Order>(`/orders/${id}`, { status }),
    onMutate: async ({ id, status }) => {
      await qc.cancelQueries({ queryKey: ordersKey });
      const prev = qc.getQueryData<Order[]>(ordersKey);
      qc.setQueryData<Order[]>(ordersKey, (old = []) =>
        old.map((o) => (o.id === id ? { ...o, status } : o))
      );
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.prev) qc.setQueryData(ordersKey, ctx.prev);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ordersKey }),
  });
}

export function useDeleteOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.delete(`/orders/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ordersKey }),
  });
}
