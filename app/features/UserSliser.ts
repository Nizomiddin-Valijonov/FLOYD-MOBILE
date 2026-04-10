import { createSlice } from '@reduxjs/toolkit';
import { userStateTypes } from 'app/types/interface';

const initialState: userStateTypes = {
  id: null,
  state: true,
};

const userSlicer = createSlice({
  name: 'userSlicer',
  initialState,
  reducers: {
    setState: (state, { payload }) => {
      state.state = payload;
    },
  },
});

export const { setState } = userSlicer.actions;
export default userSlicer.reducer;
