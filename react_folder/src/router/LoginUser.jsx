import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import style from '../style/authUser.module.css';
import { handleError, handleSuccess } from '../components/Utilis';
import axios from 'axios';

const LoginUser = () => {
  const navigate = useNavigate();
  const [loginInfo, setLoginInfo] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const { email, password } = loginInfo;

    if (!email || !password) {
      return handleError('All fields are required');
    }

    try {
      const url = 'http://localhost:8080/auth/login';
      const response = await axios.post(url, { email, password });
      const { success, message, jwtToken, user, error } = response.data;

      if (success) {
        handleSuccess(message);
        localStorage.setItem('token', jwtToken);
        // ✅ FIXED: Now stores the user object properly
        localStorage.setItem('loggedInUser', JSON.stringify(user));

        setTimeout(() => {
          // Redirect based on user role
          if (user.role === 'admin') {
            navigate('/admin');
          } else {
            navigate('/');
          }
        }, 1000);
      } else if (error) {
        handleError(error?.details?.[0]?.message || "Login failed");
      }
    } catch (err) {
      const serverErrorMessage = err.response?.data?.message || 'Something went wrong. Please try again.';
      handleError(serverErrorMessage);
    }
  };

  return (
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
            required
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
            required
          />
        </div>
        <button className="btn btn-secondary" type="submit">
          Login
        </button>
        <span>
          Don't have an account? <Link to="/signup">SignUp</Link>
        </span>
      </form>
      
      {/* ✅ ADDED: Admin credentials info */}
      <div className="mt-3 p-3 bg-light border rounded">
        <h6>Test Credentials:</h6>
        <p><strong>Admin:</strong> admin@example.com / admin123</p>
        <p><strong>Or create a new user account</strong></p>
      </div>
      
      <ToastContainer />
    </div>
  );
};

export default LoginUser;