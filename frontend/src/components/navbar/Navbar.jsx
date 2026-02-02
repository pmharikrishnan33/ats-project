import React from 'react'
import './Navbar.css'
import {Link,useLocation} from 'react-router-dom';

const Navbar = () => {
  const location=useLocation();
  const hideNavRight = ['/dashboard', '/login', '/signup'].includes(location.pathname);



  return (
    <div>
      <nav>
        <div className="nav-left">
          <Link to={'/'}className='nav-logo-link'>
            <h2 className='logo'>SMARTHIRE ATS</h2>
          </Link>
        </div>
        {!hideNavRight && (
        <div className="nav-right">
            <ul>
                <li>Home</li>
                <li>Features</li>
                <li>How it Works</li>
                <li>About</li>
                <li>contact</li>
            </ul>
            <div className='nav-btn'>
              <Link to='/login' className='btn'>Login</Link>
              <Link to='/signup' className="btn" >Sign Up</Link>
            </div>
        </div>
        )}
      </nav>
    </div>
  )
}

export default Navbar
