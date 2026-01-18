import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BlogState } from '@/types/blog';

const initialState: BlogState = {
  selectedArticleId: null,
};

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    setSelectedArticle: (state, action: PayloadAction<string | null>) => {
      state.selectedArticleId = action.payload;
    },
  },
});

export const { setSelectedArticle } = blogSlice.actions;

export const store = configureStore({
  reducer: {
    blog: blogSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
