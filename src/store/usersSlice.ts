import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../types/user';
import { fetchRandomUser } from '../services/userApi';

interface UsersState {
  list: User[];
  loading: boolean;
  error: string | null;
  selectedUser: User | null;
}

const initialState: UsersState = {
  list: [],
  loading: false,
  error: null,
  selectedUser: null,
};

export const addRandomUser = createAsyncThunk('users/addRandom', async () => {
  return await fetchRandomUser();
});

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    deleteUser(state, action: PayloadAction<string>) {
      state.list = state.list.filter((u) => u.id !== action.payload);
      if (state.selectedUser?.id === action.payload) {
        state.selectedUser = null;
      }
    },
    selectUser(state, action: PayloadAction<User>) {
      state.selectedUser = { ...action.payload };
    },
    clearSelectedUser(state) {
      state.selectedUser = null;
    },
    updateUserAddress(
      state,
      action: PayloadAction<{ id: string; address: string }>
    ) {
      const user = state.list.find((u) => u.id === action.payload.id);
      if (user) user.address = action.payload.address;
      if (state.selectedUser?.id === action.payload.id) {
        state.selectedUser.address = action.payload.address;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addRandomUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addRandomUser.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload);
      })
      .addCase(addRandomUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Unknown error';
      });
  },
});

export const { deleteUser, selectUser, clearSelectedUser, updateUserAddress } =
  usersSlice.actions;
export default usersSlice.reducer;
