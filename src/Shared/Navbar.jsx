import React, { useState } from 'react'
import "../Modules/Client/Home/Home.css"
import { Link, useNavigate } from 'react-router';
import { deleteAuth} from '../helper';
import Decode_Token from '../utils/index';
function Navbar() {
     const UserData=Decode_Token()
      const [isShow,setIsShow]=useState(false);
      const toggle=() => {
        setIsShow(!isShow);
      }
  const navigate=useNavigate();
  const Logout =() => {
    deleteAuth()
    navigate("/login")  
  }
    return (
        <div>
            <section className="top-bar-section">
        <div className="top-bar">
          <div>
            <i className="fas fa-clock"></i>  Sun-Sat: 8:00 AM till 8:00 PM
          </div>
          <div>
            <i className="fas fa-envelope"></i>  help@EliteCare.com
          </div>
          <div>
            <i className="fas fa-phone"></i>  +201023215637
          </div>
        </div>
    </section>
 <section className="navbar-section" id="mainHeader">
      <div className="navbar">
        <h2 className='text-[1.5rem] font-bold'><i className="fas fa-heartbeat"></i> EliteCare</h2>
        <div className="menu-toggle" onClick={toggle}>
          <i className="fas fa-bars" ></i>
        </div>
        <nav className={isShow ? "show" : ""}> 
          <Link to={"/"} onClick={toggle}>Home</Link>
          {UserData.UserType === '4' ?<Link to={`/profile/${UserData.sub}`} onClick={toggle}>My Profile</Link> :null}
          {UserData.UserType === '4' ?<Link to={'/History'} onClick={toggle}>My History</Link> :null}
          {UserData.UserType === '4' ?<Link to={'/Chats'} onClick={toggle}>Chats</Link> :null}
          {UserData.UserType === '4' ?<Link to={'/#Clinics'}onClick={toggle}>Clinics</Link> :null}
          <Link to="/#service" onClick={toggle}>Services</Link>
          <Link to="/#about" onClick={toggle}>About</Link>
          <Link to="/#blog" onClick={toggle}>Blogs</Link>
          <Link to="/#team" onClick={toggle}>Team</Link>
          <Link to="/#contact" onClick={toggle}>Contact</Link>
          <Link onClick={Logout}>Logout</Link>
        </nav>
    </div>
  </section> 
        </div>
    )
}

export default Navbar
