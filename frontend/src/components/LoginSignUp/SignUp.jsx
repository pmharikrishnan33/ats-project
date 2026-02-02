import React,{useState} from 'react'
import './SignUp.css'
import { GoogleLogin } from '@react-oauth/google'
import {useNavigate} from 'react-router-dom'
import SignupImg from '../../assets/signup-img.png'
import axios from 'axios'
import { Link } from 'react-router-dom';
import{ToastContainer,toast} from'react-toastify'
import 'react-toastify/dist/ReactToastify.css';



const SignUp = () => {
  const navigate = useNavigate();

const [form, setForm] = useState({
  name: "",
  email: "",
  password: "",
  reEnterPassword: "",
});


const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.name || !form.email || !form.password || !form.reEnterPassword) {
    toast.error("All fields are required");
    return;
  }

  if (form.password !== form.reEnterPassword) {
    toast.error("Passwords do not match");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        password: form.password,
        reEnterPassword: form.reEnterPassword, // matches backend field
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.message || "Signup failed");
      return;
    }

    toast.success("Signup successful");
    navigate("/dashboard");
  } catch (err) {
    console.error(err); // log real error
    toast.error("Server error");
  }
};



  return (
    
    <div className='signup'>
      <div className="signup-left">
        <h1>Create Your Account</h1>
        <p>Join SMARTHIRE and start hiring smarter today. Set up your account in seconds.</p>
        <form onSubmit={(e)=>handleSubmit(e)}>
        <div className="inputs">
          <input type="text" name="name" value={form.name} placeholder='Enter Full Name' className='form-input box1' onChange={e => setForm({...form, name:e.target.value})}/>
          <input type="email" name="email" required value={form.email} placeholder='Enter Email' className='form-input box2' onChange={e => setForm({...form, email:e.target.value})}/>
          <input type="password" name="password" value={form.password} placeholder="Enter Password" className='form-input box3'  onChange={e => setForm({...form, password:e.target.value})}/>
          <input type="password" name="reEnterPassword"  value={form.reEnterPassword} placeholder="Confirm Password" className='form-input box4' onChange={e => setForm({...form, reEnterPassword:e.target.value})}/>
          <button type="submit" className="form-input-btn box5">Sign Up</button>
        </div>
        </form>

        <p className='form-input-text'>or continue with</p>

        <div className="google-signup-wrapper">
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
      
       <p className='signup-login'>Already Have an Account? <span> <Link to='/login' className='login-link'>Login Now</Link></span></p>
      </div>
      <div className="signup-right">
        <img src={SignupImg} alt="login img" className='signup-right-image'/>
      </div>
      <ToastContainer/>
    </div>
  )

}
export default SignUp