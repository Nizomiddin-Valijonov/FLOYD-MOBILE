import { configureStore } from '@reduxjs/toolkit';
import userSlicer from './features/UserSliser';

const store = configureStore({
  reducer: {
    userSlicer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
