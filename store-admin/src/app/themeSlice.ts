import { createSlice } from '@reduxjs/toolkit';

const themeSlice = createSlice({
    name: 'theme',
    initialState: { dark: false },
    reducers: {
        change: (state) => {
            state.dark = !state.dark;
            document.documentElement.setAttribute('data-theme', state.dark ? 'dark' : 'light');
        }
    }
});

export const { change } = themeSlice.actions;
export default themeSlice.reducer;