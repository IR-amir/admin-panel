import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import type { Ticket, TicketStatus } from '../types';

export const ticketsKey = ['tickets'] as const;

export function useTickets() {
  return useQuery({
    queryKey: ticketsKey,
    queryFn: () => api.get<Ticket[]>('/tickets'),
  });
}

export function useReplyTicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reply }: { id: number; reply: string }) =>
      api.patch<Ticket>(`/tickets/${id}`, { reply }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ticketsKey }),
  });
}

export function useChangeTicketStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: TicketStatus }) =>
      api.patch<Ticket>(`/tickets/${id}`, { status }),
    onMutate: async ({ id, status }) => {
      await qc.cancelQueries({ queryKey: ticketsKey });
      const prev = qc.getQueryData<Ticket[]>(ticketsKey);
      qc.setQueryData<Ticket[]>(ticketsKey, (old = []) =>
        old.map((t) => (t.id === id ? { ...t, status } : t))
      );
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.prev) qc.setQueryData(ticketsKey, ctx.prev);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ticketsKey }),
  });
}
