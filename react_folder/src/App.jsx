import React, { useContext } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AllContext, { useContextApi } from './store/AllContext';
import { Outlet, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';


const App = () => {
  const location = useLocation();

  // Paths where Header and Footer should be hidden
  const hideHeaderPaths = ['/signup', '/login'];

  // Normalize pathname to handle edge cases (e.g., trailing slashes)
  const normalizedPath = location.pathname.replace(/\/+$/, '');

  // Check if the current path is in the hideHeaderPaths array
  const shouldHideHeader = hideHeaderPaths.includes(normalizedPath);

  return (
    <AllContext>
      {!shouldHideHeader && <Header />}
      <center>
        <Outlet />
      </center>
      {!shouldHideHeader && <Footer />}
    

    </AllContext>
  );
};

export default App;
