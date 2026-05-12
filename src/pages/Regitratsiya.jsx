import React,{useState} from 'react';
import { Link } from 'react-router-dom';
import { registr } from '../utils/Auth';
const Register = () => {
  const [name,setName]=useState()
  const [Email,setEmail]=useState()
  const [password,setPassword]=useState()
  const hendleSubmit=(e)=>{
    e.preventDefault()
    registr(name,Email,password)
    window.location.href='/login'
  }
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Ro'yxatdan o'tish</h2>
        <form onSubmit={hendleSubmit}>
          <input type="text" placeholder="Name" onChange={(e)=>setName(e.target.value)} />
          <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)}  />
          <input type="password" placeholder="Parol"  onChange={(e)=>setPassword(e.target.value)} />
          <button type="submit" className="auth-btn">Yaratish</button>
        </form>
        <p>
          Akkauntingiz bormi? <Link to="/login">Kirish</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;