import React, { useEffect, useState, useContext } from 'react';
import './LoginPopup.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../Context/Context';

const LoginPopup = () => {
  const { setIsLoggedIn, setShowLoginPopup } = useContext(StoreContext);
  const [currentState, setCurrentState] = useState("Login");
  const [toast, setToast] = useState("");
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", password: "", confirmPassword: ""
  });

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(""), 2500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userDB = JSON.parse(localStorage.getItem("farmfresh_users")) || {};

    if (currentState === "Sign Up") {
      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      if (userDB[formData.email]) {
        alert("User already exists. Please login.");
        return;
      }

      userDB[formData.email] = {
        name: formData.name,
        phone: formData.phone,
        password: formData.password
      };
      localStorage.setItem("farmfresh_users", JSON.stringify(userDB));
      setToast("Account created successfully!");
      setCurrentState("Login");

    } else if (currentState === "Login") {
      const existingUser = userDB[formData.email];

      if (!existingUser) {
        alert("User not found. Please sign up.");
        return;
      }

      if (existingUser.password !== formData.password) {
        alert("Incorrect password.");
        return;
      }

      localStorage.setItem("farmfresh_user", JSON.stringify({
        email: formData.email,
        name: existingUser.name
      }));
      setToast("Logged in successfully!");
      setIsLoggedIn(true);
      setTimeout(() => setShowLoginPopup(false), 1500);
    }

    setFormData({
      name: "", email: "", phone: "", password: "", confirmPassword: ""
    });
  };

  return (
    <div className='login-popup'>
      <form className="login-container" onSubmit={handleSubmit}>
        <div className="login-title">
          <h2>{currentState}</h2>
          <img onClick={() => setShowLoginPopup(false)} src={assets.cross_icon} alt="Close" />
        </div>

        <div className="login-inputs">
          {currentState === "Sign Up" && (
            <>
              <input type='text' name="name" placeholder='Your name' required onChange={handleChange} value={formData.name} />
              <input type='tel' name="phone" placeholder='Phone number' required onChange={handleChange} value={formData.phone} />
            </>
          )}
          <input type='email' name="email" placeholder='Your email' required onChange={handleChange} value={formData.email} />
          <input type='password' name="password" placeholder='Password' required onChange={handleChange} value={formData.password} />
          {currentState === "Sign Up" && (
            <input type='password' name="confirmPassword" placeholder='Confirm Password' required onChange={handleChange} value={formData.confirmPassword} />
          )}
        </div>

        <button type='submit'>{currentState === "Sign Up" ? "Create Account" : "Login"}</button>

        <div className="condition">
          <input type='checkbox' required />
          <p>By continuing, I agree to the Terms of Use & Privacy Policy.</p>
        </div>

        {currentState === "Login"
          ? <p>Create a new account? <span onClick={() => setCurrentState("Sign Up")}>Click here</span></p>
          : <p>Already have an account? <span onClick={() => setCurrentState("Login")}>Login here</span></p>}
      </form>

      {toast && <div className="toast-message">{toast}</div>}
    </div>
  );
};

export default LoginPopup;
