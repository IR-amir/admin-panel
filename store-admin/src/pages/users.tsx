import { useState } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';

const first = [
    { id: 1, name: 'علی', role: 'admin', phone: '09120000001' },
    { id: 2, name: 'سارا', role: 'shop', phone: '09120000002' },
    { id: 3, name: 'رضا', role: 'shop', phone: '09120000003' },
    { id: 4, name: 'مریم', role: 'shop', phone: '09120000004' },
];

export default function Users() {
    const [list, setList] = useState(first);
    const [find, setFind] = useState('');

    const show = list.filter((x) => x.name.includes(find));

    function remove(id: number) {
        if (confirm('حذف شود؟')) setList(list.filter((x) => x.id !== id));
    }

    return (
        <Layout>
            <div className="mb-5 fade">
                <h2 className="text-xl font-bold">کاربرها</h2>
                <p className="text-sm text-(--text2)">{show.length} نفر</p>
            </div>

            <Card>
                <input
                    className="input mb-4"
                    placeholder="جست‌وجو نام..."
                    value={find}
                    onChange={(e) => setFind(e.target.value)}
                />
                <div className="overflow-x-auto">
                    <table>
                        <thead><tr><th>نام</th><th>نقش</th><th>موبایل</th><th></th></tr></thead>
                        <tbody>
                            {show.map((x) => (
                                <tr key={x.id} className="hover:bg-(--bg) transition">
                                    <td className="font-bold">{x.name}</td>
                                    <td>
                                        <span
                                            className="text-xs px-2.5 py-1 rounded-full border"
                                            style={{
                                                color: x.role === 'admin' ? 'var(--blue)' : 'var(--text2)',
                                                borderColor: 'var(--line)',
                                                background: 'var(--bg)'
                                            }}
                                        >
                                            {x.role}
                                        </span>
                                    </td>
                                    <td className="text-(--text2)">{x.phone}</td>
                                    <td><button onClick={() => remove(x.id)} className="text-sm text-(--red)">حذف</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {show.length === 0 && <p className="text-center py-8 text-(--text2)">چیزی پیدا نشد</p>}
                </div>
            </Card>
        </Layout>
    );
}