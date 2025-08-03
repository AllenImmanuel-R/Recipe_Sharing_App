import React, { useState } from 'react';
import { registerUser, loginUser } from '../services/authService';
import { useNavigate } from 'react-router-dom';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = isLogin ? await loginUser(form) : await registerUser(form);
      localStorage.setItem('token', result.token);
      navigate('/');
    } catch (err) {
      alert('Auth failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {!isLogin && <input placeholder="Username" onChange={(e) => setForm({ ...form, username: e.target.value })} />}
      <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
      <p onClick={() => setIsLogin(!isLogin)} style={{ cursor: 'pointer' }}>
        {isLogin ? 'Create an account' : 'Already have an account?'}
      </p>
    </form>
  );
}

export default Auth;
