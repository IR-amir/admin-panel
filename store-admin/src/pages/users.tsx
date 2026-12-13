import { useState } from 'react';
import { useUsers, useChangeRole, useDeleteUser } from '../hooks/useUsers';
import type { UserRole } from '../types';
import Layout from '../components/Layout';
import Card from '../components/Card';

const roles: UserRole[] = ['admin', 'shop', 'user'];

export default function Users() {
  const { data: list = [], isLoading } = useUsers();
  const changeRole = useChangeRole();
  const deleteUser = useDeleteUser();
  const [find, setFind] = useState('');

  const show = list.filter((x) => x.name.includes(find));

  function remove(id: number) {
    if (confirm('حذف شود؟')) deleteUser.mutate(id);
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
        {isLoading ? (
          <p className="text-center py-8 text-(--text2)">در حال بارگذاری...</p>
        ) : (
          <div className="overflow-x-auto">
            <table>
              <thead><tr><th>نام</th><th>نقش (قابل تغییر)</th><th>موبایل</th><th></th></tr></thead>
              <tbody>
                {show.map((x) => (
                  <tr key={x.id} className="hover:bg-(--bg) transition">
                    <td className="font-bold">{x.name}</td>
                    <td>
                      <select
                        value={x.role}
                        onChange={(e) => changeRole.mutate({ id: x.id, role: e.target.value as UserRole })}
                        className="text-xs px-2.5 py-1 rounded-full border cursor-pointer"
                        style={{
                          color: x.role === 'admin' ? 'var(--blue)' : 'var(--text2)',
                          borderColor: 'var(--line)',
                          background: 'var(--bg)'
                        }}
                      >
                        {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </td>
                    <td className="text-(--text2)">{x.phone}</td>
                    <td><button onClick={() => remove(x.id)} className="text-sm text-(--red)">حذف</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {show.length === 0 && <p className="text-center py-8 text-(--text2)">چیزی پیدا نشد</p>}
          </div>
        )}
      </Card>
    </Layout>
  );
}
