import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import style from '../style/authUser.module.css';
import { handleError, handleSuccess } from '../components/Utilis';
import axios from 'axios';

const SignUp = () => {
  const navigate = useNavigate();
  const [signUpInfo, setSignUpInfo] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignUpInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    const { name, email, password } = signUpInfo;

    if (!name || !email || !password) {
      return handleError('All fields are required');
    }

    try {
      const url = 'http://localhost:8080/auth/signUp';
      const response = await axios.post(url, { name, email, password });
      const { success, message, user, error } = response.data;

      if (success) {
        handleSuccess(message);
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else if (error) {
        handleError(error?.details?.[0]?.message || "Signup failed");
      }
    } catch (err) {
      const serverErrorMessage = err.response?.data?.message || 'Something went wrong. Please try again.';
      handleError(serverErrorMessage);
    }
  };

  return (
    <div className={style.container}>
      <h3 style={{ color: 'purple' }}>SignUp Page</h3>
      <form onSubmit={handleSignUp}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            onChange={handleChange}
            autoFocus
            placeholder="Enter name.."
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            onChange={handleChange}
            placeholder="Enter email.."
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            onChange={handleChange}
            placeholder="Enter password.."
          />
        </div>
        <button className="btn btn-secondary" type="submit">
          SignUp
        </button>
        <span>
          Already have an account? <Link to="/login">Login</Link>
        </span>
      </form>
      <ToastContainer />
    </div>
  );
};

export default SignUp;
