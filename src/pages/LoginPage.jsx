import { useState } from 'react';
import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://localhost:8081/auth/login', { userId, password });
      setAuth(data.user, data.accessToken);

      if (data.user.roles.includes('ROLE_ADMIN')) {
        navigate('/admin');
      } else {
        navigate('/user');
      }
    } catch {
      alert('로그인 실패');
    }
  };

  return (
    <form onSubmit={handleLogin} style={{ maxWidth: 300, margin: '80px auto' }}>
      <h2>로그인</h2>
      <div>
        <input
          placeholder="아이디"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
      </div>
      <div>
        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button type="submit" style={{ marginTop: 12 }}>로그인</button>
    </form>
  );
}
