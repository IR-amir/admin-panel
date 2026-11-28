import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../app/authSlice';

export default function Login() {
  const [name, setName] = useState('');
  const [pass, setPass] = useState('');
  const dispatch = useDispatch();
  const go = useNavigate();

  function enter() {
    if (name === 'admin' && pass === '1234') {
      dispatch(login({ name: 'admin', role: 'admin' }));
      go('/dashboard');
    } else {
      alert('admin / 1234');
    }
  }

  return (
    <div className="min-h-screen flex bg-(--bg)">
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="box w-full max-w-[380px] fade">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-4" style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff' }}>◈</div>
          <h2 className="text-xl font-bold">ورود به پنل</h2>
          <p className="text-sm mt-1 mb-5 text-(--text2)">پنل مدیریت فروشگاه</p>
          <input className="input mb-3" placeholder="نام کاربری" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="input mb-4" type="password" placeholder="رمز" value={pass} onChange={(e) => setPass(e.target.value)} />
          <button className="btn" onClick={enter}>ورود</button>
          <p className="text-xs mt-4 text-center text-(--text2)">تست: admin / 1234</p>
        </div>
      </div>

      <div className="hidden md:flex flex-1 items-center justify-center p-10 text-white relative overflow-hidden bg-gradient-to-bl from-indigo-600 via-violet-600 to-cyan-500">
        <div className="absolute w-72 h-72 rounded-full bg-white/15 blur-2xl top-10 left-10 animate-pulse" />
        <div className="absolute w-56 h-56 rounded-full bg-black/10 blur-2xl bottom-10 right-10" />
        <div className="relative fade">
          <h1 className="text-3xl font-black leading-12">همه فروشگاه<br />یه‌جا مدیریت کن</h1>
          <p className="mt-4 text-white/80">سفارش، محصول، کاربر و فروش روزانه</p>
          <div className="flex gap-3 mt-8">
            <div className="bg-white/15 backdrop-blur rounded-2xl px-5 py-4">📦<br /><b>۱۲۸</b> سفارش</div>
            <div className="bg-white/15 backdrop-blur rounded-2xl px-5 py-4">💰<br /><b>۴.۲ م</b> فروش</div>
          </div>
        </div>
      </div>
    </div>
  );
}