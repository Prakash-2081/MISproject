import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import style from '../style/authUser.module.css';
import { handleError, handleSuccess } from '../components/Utilis';
import axios from 'axios';


const LoginUser = () => {
  const navigate = useNavigate();
  const [loginInfo, setloginInfo] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setloginInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const { email, password } = loginInfo;
  
    // Basic validation
    if (!email || !password) {
      return handleError('All fields are required');
    }
  
    try {
      const url = 'http://localhost:8080/auth/login';
      const response = await axios.post(url, { email, password });
  
      // Destructure success and message from the response
      const { success, message,jwtToken,name, error } = response.data;

  
      if (success) {
        handleSuccess(message);
        localStorage.setItem('token',jwtToken)
        localStorage.setItem('loggedInUser',name)

        setTimeout(() => {
          navigate('/');
        }, 5000);
      } else if (error) {
        // Handle backend schema validation error
        const details = error?.details?.[0]?.message || 'An error occurred';
        handleError(details);
      }
    } catch (err) {
      // Check if the backend provides an error message
      const serverErrorMessage = err.response?.data?.error?.details?.[0]?.message;
      if (serverErrorMessage) {
        handleError(serverErrorMessage);
      } else {
        // Fallback for unexpected errors
        handleError('Something went wrong. Please try again.');
      }
    }
  };
  
  

  return (
      <>
      <div className={style.container}>
        <h3 style={{ color: 'purple' }}>Login Page</h3>
        <form onSubmit={handleLogin}>
          
          <div>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              value={loginInfo.email}
              placeholder="Enter email.."
            />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              value={loginInfo.password}
              placeholder="Enter password.."
            />
          </div>
          <button className="btn btn-secondary" type="submit">
            Login
          </button>
          <span>
            Don't have an account? <Link to="/signup">SignUp</Link>
          </span>
        </form>
        <ToastContainer />
      </div>

      </>
  )
}
  
  

export default LoginUser