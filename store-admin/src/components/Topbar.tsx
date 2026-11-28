import { useDispatch, useSelector } from 'react-redux';
import { change } from '../app/themeSlice';
import type { RootState } from '../app/store';

export default function Topbar({ menu }: { menu: () => void }) {
    const user = useSelector((state: RootState) => state.auth.user);
    const dark = useSelector((state: RootState) => state.theme.dark);
    const dispatch = useDispatch();

    return (
        <div className="flex items-center justify-between p-4 border-b bg-(--box) border-(--line)">
            <div className="flex items-center gap-3">
                <button onClick={menu} className="md:hidden px-2.5 py-1.5 rounded-lg border border-(--line)">
                    ☰
                </button>
                <span>سلام {user?.name} 👋</span>
            </div>
            <button
                onClick={() => dispatch(change())}
                className="px-3 py-1.5 rounded-lg border border-(--line) text-sm"
            >
                {dark ? 'روشن' : 'تیره'}
            </button>
        </div>
    );
}