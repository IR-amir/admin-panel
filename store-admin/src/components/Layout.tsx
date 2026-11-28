import { useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../app/authSlice';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function Layout({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch();
    const go = useNavigate();

    function exit() {
        dispatch(logout());
        go('/login');
    }

    return (
        <div className="flex min-h-screen bg-[(--bg)] text-[(--text)]">
            <Sidebar open={open} close={() => setOpen(false)} exit={exit} />
            <div className="flex-1 min-w-0">
                <Topbar menu={() => setOpen(true)} />
                <div className="p-5">{children}</div>
            </div>
        </div>
    );
}