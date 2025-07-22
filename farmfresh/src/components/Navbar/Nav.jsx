import React, { useContext, useEffect, useRef, useState } from 'react';
import './Nav.css';
import { assets } from '../../assets/assets';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../Context/Context';

const Nav = () => {
  const [menu, setMenu] = useState("Home");
  const {
    carttotal,
    isLoggedIn,
    setIsLoggedIn,
    setShowLoginPopup
  } = useContext(StoreContext);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("farmfresh_user");
    setIsLoggedIn(false);
    setDropdownOpen(false);
  };

  return (
    <div className='navbar'>
      <Link to="/"><img src={assets.logo} className='logo' alt="Logo" /></Link>

      <ul className='middle'>
        <Link to='/' onClick={() => setMenu("Home")} className={menu === "Home" ? "active" : ""}>Home</Link>
        <a href='#explore-menu' onClick={() => setMenu("Menu")} className={menu === "Menu" ? "active" : ""}>Menu</a>
        <a href='#app-download' onClick={() => setMenu("About")} className={menu === "About" ? "active" : ""}>About</a>
        <a href='#footer' onClick={() => setMenu("Contact-us")} className={menu === "Contact-us" ? "active" : ""}>Contact-us</a>
      </ul>

      <div className='right'>
        <img src={assets.search_icon} alt="Search" />
        <div className='basket'>
          <Link to='/cart'><img src={assets.basket_icon} alt="Cart" /></Link>
          <div className={carttotal() === 0 ? "" : "dot"}></div>
        </div>

        {!isLoggedIn ? (
          <button onClick={() => setShowLoginPopup(true)}>Sign in</button>
        ) : (
          <div className='user-dropdown' ref={dropdownRef}>
            <img
              src={assets.profile_icon}
              alt="User"
              className="user-icon"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            />
            {dropdownOpen && (
              <div className='dropdown-box'>
                <p onClick={() => {
                  navigate('/profile');
                  setDropdownOpen(false);
                }}>My Profile</p>
                <p onClick={handleLogout}>Logout</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Nav;
