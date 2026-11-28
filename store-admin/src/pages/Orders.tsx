import { useState } from 'react';
import { orders } from '../data/list';
import type { Order } from '../data/list';
import Layout from '../components/Layout';
import Card from '../components/Card';

function color(s: string) {
    if (s === 'ارسال شد') return 'var(--green)';
    if (s === 'لغو شد') return 'var(--red)';
    return 'var(--orange)';
}

export default function Orders() {
    const [find, setFind] = useState('');
    const [pick, setPick] = useState('همه');
    const [page, setPage] = useState(1);
    const [open, setOpen] = useState<Order | null>(null);
    const per = 6;

    const picks = ['همه', 'ارسال شد', 'در حال آماده‌سازی', 'لغو شد'];

    const show = orders.filter((x) => {
        const ok1 = x.name.includes(find) || String(x.id).includes(find);
        const ok2 = pick === 'همه' || x.status === pick;
        return ok1 && ok2;
    });

    const last = Math.max(1, Math.ceil(show.length / per));
    const safe = Math.min(page, last);
    const rows = show.slice((safe - 1) * per, safe * per);

    function down() {
        const head = 'id,name,price,status\n';
        const body = show.map((x) => `${x.id},${x.name},${x.price},${x.status}`).join('\n');
        const url = URL.createObjectURL(new Blob([head + body], { type: 'text/csv' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = 'orders.csv';
        a.click();
    }

    return (
        <Layout>
            <div className="flex items-center justify-between mb-5 fade">
                <div>
                    <h2 className="text-xl font-bold">سفارش‌ها</h2>
                    <p className="text-sm text-(--text2)">{show.length} سفارش پیدا شد</p>
                </div>
                <button className="btn" style={{ width: 130 }} onClick={down}>خروجی اکسل</button>
            </div>

            <Card>
                <input
                    className="input"
                    placeholder="جست‌وجو نام یا کد..."
                    value={find}
                    onChange={(e) => { setFind(e.target.value); setPage(1); }}
                />
                <div className="flex gap-2 mt-3 flex-wrap">
                    {picks.map((p) => (
                        <button
                            key={p}
                            onClick={() => { setPick(p); setPage(1); }}
                            className="text-sm px-3 py-1.5 rounded-full border"
                            style={{
                                borderColor: 'var(--line)',
                                background: pick === p ? 'var(--blue)' : 'var(--bg)',
                                color: pick === p ? '#fff' : 'var(--text2)'
                            }}
                        >
                            {p}
                        </button>
                    ))}
                </div>
            </Card>

            <div className="h-4" />

            <Card title="لیست سفارش">
                <div className="overflow-x-auto">
                    <table>
                        <thead><tr><th>کد</th><th>نام</th><th>مبلغ</th><th>تاریخ</th><th>وضعیت</th><th></th></tr></thead>
                        <tbody>
                            {rows.map((x) => (
                                <tr key={x.id} className="hover:bg-(--bg) transition">
                                    <td>#{x.id}</td>
                                    <td className="font-bold">{x.name}</td>
                                    <td>{x.price}</td>
                                    <td className="text-(--text2)">{x.date}</td>
                                    <td>
                                        <span className="text-xs px-2.5 py-1 rounded-full border" style={{ color: color(x.status), borderColor: 'var(--line)', background: 'var(--bg)' }}>
                                            {x.status}
                                        </span>
                                    </td>
                                    <td><button onClick={() => setOpen(x)} className="text-sm" style={{ color: 'var(--blue)' }}>جزئیات</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {rows.length === 0 && <p className="text-center py-8 text-(--text2)">چیزی پیدا نشد</p>}
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-(--line)">
                    <span className="text-sm text-(--text2)">صفحه {safe} از {last}</span>
                    <div className="flex gap-2">
                        <button disabled={safe <= 1} onClick={() => setPage(safe - 1)} className="input" style={{ width: 80 }}>قبلی</button>
                        <button disabled={safe >= last} onClick={() => setPage(safe + 1)} className="input" style={{ width: 80 }}>بعدی</button>
                    </div>
                </div>
            </Card>

            {open && (
                <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/40" onClick={() => setOpen(null)}>
                    <div className="box w-full max-w-[360px] fade" onClick={(e) => e.stopPropagation()}>
                        <h3 className="font-bold mb-4">سفارش #{open.id}</h3>
                        <p className="text-sm mb-2">نام: <b>{open.name}</b></p>
                        <p className="text-sm mb-2">موبایل: <b>{open.phone}</b></p>
                        <p className="text-sm mb-2">آدرس: {open.address}</p>
                        <p className="text-sm mb-2">تعداد: {open.count}</p>
                        <p className="text-sm mb-4">مبلغ: <b>{open.price}</b></p>
                        <button className="btn" onClick={() => setOpen(null)}>بستن</button>
                    </div>
                </div>
            )}
        </Layout>
    );
}