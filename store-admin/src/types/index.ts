export type OrderStatus = 'ارسال شد' | 'در حال آماده‌سازی' | 'لغو شد';

export type Order = {
  id: number;
  name: string;
  price: string;
  date: string;
  status: OrderStatus;
  phone: string;
  address: string;
  count: number;
};

export type Item = {
  id: number;
  name: string;
  group: string;
  price: string;
  count: number;
  on: boolean;
};

export type UserRole = 'admin' | 'shop' | 'user';

export type UserItem = {
  id: number;
  name: string;
  role: UserRole;
  phone: string;
};

export type TicketStatus = 'باز' | 'در حال بررسی' | 'بسته';

export type Ticket = {
  id: number;
  user: string;
  subject: string;
  message: string;
  status: TicketStatus;
  reply: string;
  date: string;

};
