import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  setAuth: (user, token) => {
    localStorage.setItem('accessToken', token); // 로컬스토리지 저장
    set({ user, token });                       // zustand state 업데이트
  },
  logout: () => {
    localStorage.removeItem('accessToken');
    set({ user: null, token: null });
  },
}));
