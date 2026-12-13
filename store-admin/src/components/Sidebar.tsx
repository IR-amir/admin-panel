import { Link, useLocation } from 'react-router-dom';

type Props = {
    open: boolean;
    close: () => void;
    exit: () => void;
};

export default function Sidebar({ open, close, exit }: Props) {
    const path = useLocation().pathname;

    const menu = [
        { id: 1, name: 'داشبورد', link: '/dashboard' },
        { id: 2, name: 'محصول‌ها', link: '/products' },
        { id: 3, name: 'سفارش‌ها', link: '/orders' },
        { id: 4, name: 'کاربرها', link: '/users' },
    ];

    return (
        <>
            {open && <div onClick={close} className="fixed inset-0 bg-black/30 z-10 md:hidden" />}
            <div
                className={`fixed md:static z-20 top-0 bottom-0 w-[230px] p-5 border-l transition-all duration-200 bg-(--box) border border-(--box) ${open ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}
            >
                <h3 className="font-bold mb-6">پنل فروشگاه</h3>
                {menu.map((item) => (
                    <Link
                        key={item.id}
                        to={item.link}
                        onClick={close}
                        className={`block p-2.5 rounded-lg mb-1 ${path === item.link ? 'bg-[(--bg)] font-bold text-[(--text)]' : 'text-[(--text2)]'}`}
                    >
                        {item.name}
                    </Link>
                ))}
                <button onClick={exit} className="text-[(--red)] mt-6">
                    خروج
                </button>
            </div>
        </>
    );
}