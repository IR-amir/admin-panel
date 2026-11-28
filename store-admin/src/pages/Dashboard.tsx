import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { cards, sells, orders } from '../data/list';
import Layout from '../components/Layout';

function color(s: string) {
  if (s === 'ارسال شد') return 'var(--green)';
  if (s === 'لغو شد') return 'var(--red)';
  return 'var(--orange)';
}

export default function Dashboard() {
  return (
    <Layout>
      <div className="flex items-center justify-between mb-5 fade">
        <div>
          <h2 className="text-xl font-bold">داشبورد</h2>
          <p className="text-sm text-(--text2)">نمای کلی فروش امروز</p>
        </div>
        <button className="btn" style={{ width: 130 }}>+ سفارش جدید</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {cards.map((item, i) => (
          <div key={item.id} className={`box card-h fade d${i + 1}`}>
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
        <table>
          <thead><tr><th>کد</th><th>نام</th><th>مبلغ</th><th>وضعیت</th></tr></thead>
          <tbody>
            {orders.map((row) => (
              <tr key={row.id}>
                <td>#{row.id}</td>
                <td>{row.name}</td>
                <td>{row.price}</td>
                <td><span className="text-xs px-2.5 py-1 rounded-full" style={{ color: color(row.status), background: 'var(--bg)', border: '1px solid var(--line)' }}>{row.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}