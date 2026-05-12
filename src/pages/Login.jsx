import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { login } from '../utils/Auth';

const Login = () => {
  const [name, setName] = useState()
  const [password, setPassword] = useState()
  const submit = (e) => {
    e.preventDefault()
    login(name, password)
  }
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Kirish</h2>
        <form onSubmit={submit}>
          <input type="text" placeholder="Name" onChange={(e) => setName(e.target.value)} />
          <input type="password" placeholder="Parol" onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className="auth-btn">Kirish</button>
        </form>
        <p>
          Akkauntingiz yo'qmi? <Link to="/registratsiya">Ro'yxatdan o'tish</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;