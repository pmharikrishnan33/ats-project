import React,{useState} from 'react'
import Navbar from './components/navbar/Navbar'
import Hero from './components/Hero/Hero'
import Login from './components/LoginSignUp/Login'
import SignUp from './components/LoginSignUp/SignUp'
import Dashboard from './components/Dashboard/Dashboard'
import { GoogleOAuthProvider } from '@react-oauth/google';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import "react-toastify/dist/ReactToastify.css";
import { CookiesProvider } from 'react-cookie';



const App = () => {

  // const [user,setLoginUser]=useState({})
  return (
    <GoogleOAuthProvider clientId='631413643144-2rnlv33m6ufkh96nqe7cki0cl28hnofb.apps.googleusercontent.com'>
    <CookiesProvider>
    <Router>
      <div>
        <Navbar/>
        <Routes>

          <Route path="/" element={<Hero/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path='/signup' element={<SignUp/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
        </Routes>
      </div>
    </Router>
    </CookiesProvider>
    </GoogleOAuthProvider>
  )
}

export default App