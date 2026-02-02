import React, { useState, useEffect } from 'react';
import './Login.css';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate, Link} from 'react-router-dom';
import loginImg from '../../assets/login-img.png';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import { useCookies } from 'react-cookie';


const Login = () => {

// export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!email || !password) {
    toast.error("All fields required");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.message || "Login failed");
    } else {
      toast.success("Login successful");
      navigate("/dashboard");
    }
  } catch (err) {
    console.error(err);
    toast.error("Server error");
  }
};


  return (
    <div className='login'>
      {/* {console.log('user',user)} */}
      <div className="login-left">
        <h1>Welcome Back!</h1>
        <p>Let’s continue building your smart hiring process.</p>
        <div className="inputs">
          <form onSubmit={handleSubmit}>
          <input type="email" name="email"  required value={email} placeholder='Enter Email' className='form-input box1' onChange={e => setEmail(e.target.value)}/>
          <input type="password" name="password" value={password}  placeholder="Enter Password" className='form-input box2'  onChange={e => setPassword(e.target.value)}/>
          <button type="submit" className='form-input-btn'>Login</button>
          </form>
        </div>

        <p className='form-input-text'>or continue with</p>

        <div className="google-login-wrapper">
          <GoogleLogin
            onSuccess={credentialResponse => {
              navigate("/dashboard")
              console.log(credentialResponse);
            }}
            onError={() => {
              console.log('Login Failed');
            }}
          />
        </div>
        <p className='register'>Not a User? <span><Link to='/signup' className='register-link'>Register Now</Link></span></p>
        
      </div>
      <div className="login-right">
        <img src={loginImg} alt="login img" className='login-right-image'/>
      </div>
      <ToastContainer/>
    </div>
  )
}
export default Login;
