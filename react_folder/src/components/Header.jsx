import React, { useContext } from 'react';
import { CiShoppingCart } from "react-icons/ci";
import style from '../style/Header.module.css';
import { useContextApi } from '../store/AllContext';
import { useLocation, Link, useNavigate } from 'react-router-dom';

const Header = () => {
    const { findLength, handleLogOut, loggedInUser } = useContext(useContextApi);
    const location = useLocation();
    const navigate = useNavigate();
    
    // ✅ Check if user is logged in and get user role
    const token = localStorage.getItem('token');
    const isLoggedIn = !!token;
    
    let userRole = null;
    if (isLoggedIn) {
        try {
            const userStr = localStorage.getItem('loggedInUser');
            const user = JSON.parse(userStr);
            userRole = user.role;
        } catch (error) {
            // If parsing fails, treat as not logged in
        }
    }

    return (
        <>
            <div className="container">
                <header className="d-flex justify-content-center py-3">
                    <ul className="nav nav-pills">
                        <Link to='/'><li className="nav-item"><span className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} aria-current="page">Home</span></li></Link>
                        
                        {/* ✅ Only show admin link if user is admin */}
                        {isLoggedIn && userRole === 'admin' && (
                            <Link to='/admin'><li className="nav-item"><span className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}>Admin dashboard</span></li></Link>
                        )}
                        
                        <Link to='/about'><li className="nav-item"><span className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>Who we are</span></li></Link>
                        <Link to='/purpose'><li className="nav-item"><span className={`nav-link ${location.pathname === '/purpose' ? 'active' : ''}`}>Purpose</span></li></Link>
                        
                        {/* ✅ Show logout if logged in, signin if not */}
                        {isLoggedIn ? (
                            <button className='btn btn-secondary' onClick={handleLogOut} style={{ marginLeft: '8px' }}>Logout</button>
                        ) : (
                            <Link to='/login'><button className='btn btn-secondary' style={{ marginLeft: '8px' }}>Sign In</button></Link>
                        )}
                    </ul>

                    <div>
                        <a onClick={() => navigate('/checkout')}>
                            <CiShoppingCart style={{ width: '50px', height: '50px', cursor: 'pointer' }} />
                        </a>
                        <span className={style.bagStyle}>{findLength}</span>
                    </div>
                    <div className={style.userNameStyle}>
                        <h5>Welcome</h5>
                        {loggedInUser ? (<h5>-{loggedInUser}</h5>) : <h5>-Guest</h5>}
                    </div>
                </header>
            </div>
        </>
    );
};

export default Header;