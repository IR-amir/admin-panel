import { useState } from 'react';
import { useItems, useUpdateItem, useAddItem, useDeleteItem } from '../hooks/useItems';
import Layout from '../components/Layout';

export default function Products() {
  const { data: list = [], isLoading } = useItems();
  const updateItem = useUpdateItem();
  const addItem = useAddItem();
  const deleteItem = useDeleteItem();

  const [find, setFind] = useState('');
  const [group, setGroup] = useState('همه');
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const per = 6;

  const groups = ['همه', ...Array.from(new Set(list.map((x) => x.group)))];

  const show = list.filter((x) => {
    const ok1 = x.name.includes(find);
    const ok2 = group === 'همه' || x.group === group;
    return ok1 && ok2;
  });

  const last = Math.max(1, Math.ceil(show.length / per));
  const safe = Math.min(page, last);
  const rows = show.slice((safe - 1) * per, safe * per);

  function remove(id: number) {
    if (confirm('حذف شود؟')) deleteItem.mutate(id);
  }

  function save() {
    if (!name) return;
    addItem.mutate({ name, group: 'جانبی', price: price || '۰', count: 1, on: true });
    setName(''); setPrice(''); setOpen(false); setPage(1);
  }

  return (
    <Layout>
      <div className="flex items-center justify-between mb-5 fade">
        <div>
          <h2 className="text-xl font-bold">محصول‌ها</h2>
          <p className="text-sm text-(--text2)">{show.length} کالا پیدا شد</p>
        </div>
        <button className="btn" style={{ width: 130 }} onClick={() => setOpen(true)}>+ محصول</button>
      </div>

      <div className="box mb-5 fade d1">
        <input className="input" placeholder="جست‌وجو..." value={find} onChange={(e) => { setFind(e.target.value); setPage(1); }} />
        <div className="flex gap-2 mt-3 flex-wrap">
          {groups.map((g) => (
            <button
              key={g}
              onClick={() => { setGroup(g); setPage(1); }}
              className="text-sm px-3 py-1.5 rounded-full border"
              style={{
                borderColor: 'var(--line)',
                background: group === g ? 'var(--blue)' : 'var(--bg)',
                color: group === g ? '#fff' : 'var(--text2)'
              }}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="box fade d2">
        {isLoading ? (
          <p className="text-center py-8 text-(--text2)">در حال بارگذاری...</p>
        ) : (
          <div className="overflow-x-auto">
            <table>
              <thead><tr><th>نام</th><th>گروه</th><th>قیمت</th><th>موجودی</th><th>وضعیت</th><th></th></tr></thead>
              <tbody>
                {rows.map((x) => (
                  <tr key={x.id} className="hover:bg-(--bg) transition">
                    <td className="font-bold">{x.name}</td>
                    <td className="text-(--text2)">{x.group}</td>
                    <td>
                      <input
                        className="input"
                        style={{ padding: '5px 8px', fontSize: 13, width: 130, textAlign: 'center' }}
                        value={x.price}
                        onChange={(e) => updateItem.mutate({ id: x.id, patch: { price: e.target.value } })}
                      />
                    </td>
                    <td>
                      <input
                        className="input"
                        type="number"
                        style={{ padding: '5px 8px', fontSize: 13, width: 80, textAlign: 'center' }}
                        value={x.count}
                        onChange={(e) => {
                          const c = Number(e.target.value) || 0;
                          updateItem.mutate({ id: x.id, patch: { count: c, on: c > 0 } });
                        }}
                      />
                    </td>
                    <td>
                      <span
                        className="text-xs px-2.5 py-1 rounded-full border"
                        style={{ color: x.on ? 'var(--green)' : 'var(--red)', borderColor: 'var(--line)', background: 'var(--bg)' }}
                      >
                        {x.on ? 'موجود' : 'ناموجود'}
                      </span>
                    </td>
                    <td>
                      <button onClick={() => remove(x.id)} className="text-sm text-(--red)">حذف</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length === 0 && <p className="text-center py-8 text-(--text2)">چیزی پیدا نشد</p>}
          </div>
        )}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-(--line)">
          <span className="text-sm text-(--text2)">صفحه {safe} از {last}</span>
          <div className="flex gap-2">
            <button disabled={safe <= 1} onClick={() => setPage(safe - 1)} className="input" style={{ width: 80 }}>قبلی</button>
            <button disabled={safe >= last} onClick={() => setPage(safe + 1)} className="input" style={{ width: 80 }}>بعدی</button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/40" onClick={() => setOpen(false)}>
          <div className="box w-full max-w-[360px] fade" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-bold mb-4">محصول جدید</h3>
            <input className="input mb-3" placeholder="نام محصول" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="input mb-4" placeholder="قیمت" value={price} onChange={(e) => setPrice(e.target.value)} />
            <div className="flex gap-2">
              <button className="btn" onClick={save}>ثبت</button>
              <button className="input" onClick={() => setOpen(false)}>بستن</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
