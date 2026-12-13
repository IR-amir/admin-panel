import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useOrders, useChangeOrderStatus } from '../hooks/useOrders';
import { useTickets, useReplyTicket, useChangeTicketStatus } from '../hooks/useTickets';
import { parsePrice, formatPrice } from '../lib/format';
import type { OrderStatus, TicketStatus } from '../types';
import Layout from '../components/Layout';

const orderStatuses: OrderStatus[] = ['ارسال شد', 'در حال آماده‌سازی', 'لغو شد'];
const ticketStatuses: TicketStatus[] = ['باز', 'در حال بررسی', 'بسته'];

const sells = [
  { name: 'شنبه', sell: 400 }, { name: 'یکشنبه', sell: 650 },
  { name: 'دوشنبه', sell: 500 }, { name: 'سه‌شنبه', sell: 820 },
  { name: 'چهارشنبه', sell: 700 }, { name: 'پنجشنبه', sell: 950 }, { name: 'جمعه', sell: 780 },
];

function orderColor(s: string) {
  if (s === 'ارسال شد') return 'var(--green)';
  if (s === 'لغو شد') return 'var(--red)';
  return 'var(--orange)';
}
function ticketColor(s: string) {
  if (s === 'باز') return 'var(--blue)';
  if (s === 'بسته') return 'var(--green)';
  return 'var(--orange)';
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { data: orders = [], isLoading } = useOrders();
  const { data: tickets = [] } = useTickets();
  const changeOrder = useChangeOrderStatus();
  const replyTicket = useReplyTicket();
  const changeTicket = useChangeTicketStatus();

  const [openTickets, setOpenTickets] = useState(false);
  const [replies, setReplies] = useState<Record<number, string>>({});

  const openCount = tickets.filter((t) => t.status === 'باز').length;
  const totalSales = orders
    .filter((o) => o.status !== 'لغو شد')
    .reduce((s, o) => s + parsePrice(o.price), 0);

  const viewCards = [
    { id: 1, name: 'فروش امروز', value: formatPrice(totalSales), up: '+۱۲٪', icon: '💰', back: '#eef2ff', color: '#4f46e5', onClick: () => navigate('/orders?filter=today') },
    { id: 2, name: 'سفارش‌ها', value: String(orders.length), up: '+۸٪', icon: '📦', back: '#fef3c7', color: '#d97706', onClick: () => navigate('/orders?status=در حال آماده‌سازی') },
    { id: 3, name: 'کاربرها', value: '۱٬۰۴۰', up: '+۵٪', icon: '👥', back: '#dcfce7', color: '#16a34a', onClick: () => navigate('/users') },
    { id: 4, name: 'تیکت باز', value: openCount.toLocaleString('fa-IR'), up: '-۲٪', icon: '🎧', back: '#fee2e2', color: '#dc2626', onClick: () => setOpenTickets(true) },
  ];

  return (
    <Layout>
      <div className="flex items-center justify-between mb-5 fade">
        <div>
          <h2 className="text-xl font-bold">داشبورد</h2>
          <p className="text-sm text-(--text2)">نمای کلی فروش امروز</p>
        </div>
        <button className="btn" style={{ width: 130 }} onClick={() => navigate('/orders')}>+ سفارش جدید</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {viewCards.map((item, i) => (
          <div key={item.id} className={`box card-h fade d${i + 1} cursor-pointer`} onClick={item.onClick}>
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl" style={{ background: item.back }}>{item.icon}</div>
              <span className="text-xs px-2 py-1 rounded-full" style={{ background: item.back, color: item.color }}>{item.up}</span>
            </div>
            <p className="text-sm mt-4 text-(--text2)">{item.name}</p>
            <p className="font-black text-lg mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="box mb-5 fade d3">
        <p className="font-bold mb-4">فروش هفته</p>
        <div style={{ height: 260 }}>
          <ResponsiveContainer>
            <AreaChart data={sells}>
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity={.35} />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={.4} />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid var(--line)' }} />
              <Area type="monotone" dataKey="sell" stroke="#4f46e5" strokeWidth={2.5} fill="url(#g)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="box fade d4">
        <p className="font-bold mb-2">آخرین سفارش‌ها</p>
        {isLoading ? (
          <p className="text-center py-6 text-(--text2)">در حال بارگذاری...</p>
        ) : (
          <table>
            <thead><tr><th>کد</th><th>نام</th><th>مبلغ</th><th>وضعیت</th></tr></thead>
            <tbody>
              {orders.slice(0, 5).map((row) => (
                <tr key={row.id}>
                  <td>#{row.id}</td>
                  <td>{row.name}</td>
                  <td>{row.price}</td>
                  <td>
                    <select
                      value={row.status}
                      onChange={(e) => changeOrder.mutate({ id: row.id, status: e.target.value as OrderStatus })}
                      className="text-xs px-2.5 py-1 rounded-full border cursor-pointer"
                      style={{ color: orderColor(row.status), background: 'var(--bg)', borderColor: 'var(--line)' }}
                    >
                      {orderStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {openTickets && (
        <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/40" onClick={() => setOpenTickets(false)}>
          <div className="box w-full max-w-[560px] fade" style={{ maxHeight: '85vh', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">تیکت‌های پشتیبانی</h3>
              <button onClick={() => setOpenTickets(false)} className="text-(--text2)">✕</button>
            </div>
            {tickets.length === 0 && <p className="text-center py-6 text-(--text2)">تیکتی وجود ندارد</p>}
            {tickets.map((t) => (
              <div key={t.id} className="box mb-3" style={{ padding: 14 }}>
                <div className="flex items-center justify-between mb-2">
                  <b>{t.subject}</b>
                  <span className="text-xs px-2 py-0.5 rounded-full border" style={{ color: ticketColor(t.status), borderColor: 'var(--line)', background: 'var(--bg)' }}>
                    {t.status}
                  </span>
                </div>
                <p className="text-sm mb-1 text-(--text2)">{t.user} · {t.date}</p>
                <p className="text-sm mb-3">{t.message}</p>
                <textarea
                  className="input mb-2"
                  rows={2}
                  placeholder="پاسخ..."
                  value={replies[t.id] ?? t.reply}
                  onChange={(e) => setReplies((p) => ({ ...p, [t.id]: e.target.value }))}
                />
                <div className="flex gap-2 items-center">
                  <button
                    className="btn"
                    style={{ width: 'auto', padding: '7px 14px', fontSize: 13 }}
                    onClick={() => replyTicket.mutate({ id: t.id, reply: replies[t.id] ?? t.reply })}
                  >
                    ذخیره پاسخ
                  </button>
                  <select
                    value={t.status}
                    onChange={(e) => changeTicket.mutate({ id: t.id, status: e.target.value as TicketStatus })}
                    className="input text-sm"
                    style={{ width: 'auto', padding: '7px 10px' }}
                  >
                    {ticketStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Layout>
  );
}
