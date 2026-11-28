export const cards = [
  { id: 1, name: 'فروش امروز', value: '۴٬۲۰۰٬۰۰۰', up: '+۱۲٪', icon: '💰', back: '#eef2ff', color: '#4f46e5' },
  { id: 2, name: 'سفارش‌ها', value: '۱۲۸', up: '+۸٪', icon: '📦', back: '#fef3c7', color: '#d97706' },
  { id: 3, name: 'کاربرها', value: '۱٬۰۴۰', up: '+۵٪', icon: '👥', back: '#dcfce7', color: '#16a34a' },
  { id: 4, name: 'تیکت باز', value: '۱۲', up: '-۲٪', icon: '🎧', back: '#fee2e2', color: '#dc2626' },
];

export const sells = [
  { name: 'شنبه', sell: 400 },
  { name: 'یکشنبه', sell: 650 },
  { name: 'دوشنبه', sell: 500 },
  { name: 'سه‌شنبه', sell: 820 },
  { name: 'چهارشنبه', sell: 700 },
  { name: 'پنجشنبه', sell: 950 },
  { name: 'جمعه', sell: 780 },
];

export type Order = {
  id: number;
  name: string;
  price: string;
  date: string;
  status: string;
  phone: string;
  address: string;
  count: number;
};

export const orders: Order[] = [
  { id: 101, name: 'علی', price: '۸۵۰٬۰۰۰', date: '۰۸/۱۲', status: 'ارسال شد', phone: '09120000001', address: 'تهران، ولیعصر', count: 2 },
  { id: 102, name: 'سارا', price: '۱٬۲۰۰٬۰۰۰', date: '۰۸/۱۲', status: 'در حال آماده‌سازی', phone: '09120000002', address: 'کرج، گوهردشت', count: 1 },
  { id: 103, name: 'رضا', price: '۴۵۰٬۰۰۰', date: '۰۸/۱۱', status: 'لغو شد', phone: '09120000003', address: 'مشهد، احمدآباد', count: 3 },
  { id: 104, name: 'مریم', price: '۲٬۱۰۰٬۰۰۰', date: '۰۸/۱۱', status: 'ارسال شد', phone: '09120000004', address: 'اصفهان، مرداویج', count: 1 },
  { id: 105, name: 'امیر', price: '۷۶۰٬۰۰۰', date: '۰۸/۱۰', status: 'در حال آماده‌سازی', phone: '09120000005', address: 'شیراز، معالی‌آباد', count: 2 },
  { id: 106, name: 'نگار', price: '۱٬۹۰۰٬۰۰۰', date: '۰۸/۱۰', status: 'ارسال شد', phone: '09120000006', address: 'تبریز، ولیعصر', count: 4 },
  { id: 107, name: 'سام', price: '۳۲۰٬۰۰۰', date: '۰۸/۰۹', status: 'لغو شد', phone: '09120000007', address: 'تهران، نارمک', count: 1 },
];