  import React, { StrictMode, Suspense } from 'react';
  import { createRoot } from 'react-dom/client';
  import { createBrowserRouter, RouterProvider } from 'react-router-dom';
  import 'bootstrap/dist/css/bootstrap.min.css';
  import 'react-toastify/ReactToastify.css'
  import CheckOut from './components/CheckOut.jsx';
  import Payment from './components/Payment.jsx';
  const App = React.lazy(() => import('./App.jsx'));
  const Product = React.lazy(() => import('./components/Product.jsx'));
  const About = React.lazy(() => import('./router/About.jsx'));
  const Purpose = React.lazy(() => import('./router/Purpose.jsx'));
  const SignUp=React.lazy(()=>import('./router/SignUp.jsx'))
  const LoginUser=React.lazy(()=>import('./router/LoginUser.jsx'));
  import AdminRoute from './router/AdminRoute';
import PaymentFailure from './components/PaymentFailure.jsx';


  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <App />
        </Suspense>
      ),
      children: [
        {
          path: '/',
          element: (
            <Suspense fallback={<div>Loading Product...</div>}>
              <Product />
            </Suspense>
          ),
        },
        {
          path: '/about',
          element: (
            <Suspense fallback={<div>Loading About...</div>}>
              <About />
            </Suspense>
          ),
        },
        {
          path: '/admin',
          element: <AdminRoute />,
        },
        {
          path: '/purpose',
          element: (
            <Suspense fallback={<div>Loading Purpose...</div>}>
              <Purpose />
            </Suspense>
          ),
        },{
          path: '/login',
          element: (
            <Suspense fallback={<div>Loading Login...</div>}>
              < LoginUser/>
            </Suspense>
          ),
        },  
        {
          path: '/signup',
          element: (
            <Suspense fallback={<div>Loading Login...</div>}>
              < SignUp/>
            </Suspense>
          ),
        }, 
        {
          path: '/checkout',
          element: (
            <Suspense fallback={<div>Loading Login...</div>}>
              < CheckOut/>
            </Suspense>
          ),
        }, 
        {
          path: '/payment',
          element: (
            <Suspense fallback={<div>Loading Login...</div>}>
              <Payment />
            </Suspense>
          ),
        }, 
         {
        path: "/payment-success",
        element: <Payment />,
      },
      {
        path: "/payment-failure",
        element: <PaymentFailure />,
      }
      ],
    },
  ]);

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
