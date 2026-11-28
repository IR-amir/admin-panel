import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type Item = {
    id: number;
    name: string;
    group: string;
    price: string;
    count: number;
    on: boolean;
};

const first: Item[] = [
    { id: 1, name: 'گوشی سامسونگ A54', group: 'موبایل', price: '۱۴٬۵۰۰٬۰۰۰', count: 12, on: true },
    { id: 2, name: 'لپ‌تاپ ایسوس', group: 'لپ‌تاپ', price: '۳۸٬۰۰۰٬۰۰۰', count: 5, on: true },
    { id: 3, name: 'هدفون بلوتوثی', group: 'جانبی', price: '۱٬۸۰۰٬۰۰۰', count: 0, on: false },
    { id: 4, name: 'ساعت هوشمند', group: 'ساعت', price: '۴٬۲۰۰٬۰۰۰', count: 20, on: true },
    { id: 5, name: 'کیبورد مکانیکال', group: 'جانبی', price: '۲٬۶۰۰٬۰۰۰', count: 8, on: true },
    { id: 6, name: 'گوشی شیائومی نوت ۱۳', group: 'موبایل', price: '۱۱٬۲۰۰٬۰۰۰', count: 15, on: true },
    { id: 7, name: 'مانیتور ال‌جی ۲۷', group: 'لپ‌تاپ', price: '۹٬۸۰۰٬۰۰۰', count: 3, on: true },
    { id: 8, name: 'موس گیمینگ', group: 'جانبی', price: '۹۵۰٬۰۰۰', count: 0, on: false },
];

const itemsSlice = createSlice({
    name: 'items',
    initialState: { list: first },
    reducers: {
        del: (state, action: PayloadAction<number>) => {
            state.list = state.list.filter((x) => x.id !== action.payload);
        },
        change: (state, action: PayloadAction<number>) => {
            const it = state.list.find((x) => x.id === action.payload);
            if (it) it.on = !it.on;
        },
        add: (state, action: PayloadAction<Item>) => {
            state.list.unshift(action.payload);
        }
    }
});

export const { del, change, add } = itemsSlice.actions;
export default itemsSlice.reducer;