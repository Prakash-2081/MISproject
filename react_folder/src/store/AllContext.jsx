import React, { createContext, useEffect, useState }  from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { handleSuccess } from '../components/Utilis';


export const useContextApi=createContext({
    item: [],
    AddToCart: () => {},
    handleDelete: [],
    findLength:[],
    loggedInUser: [],
    handleLogOut: [],
    toast: ''
})

const AllContext = ({children}) => {

    
    const [item,setItem]=useState([]);
    const getProduct=async()=>{
        const res=await axios.get('http://localhost:8080/products');
        setItem(res.data);
        console.log(res.data);
    }

    const handleDelete = async (id) => {
      if (!id) {
          handleError('Invalid item ID');
          return;
      }
  
      try {
          const res = await axios.delete(`http://localhost:8080/products/${id}`);
          const { success, message, error } = res.data;
  
          setItem(item.filter(p => p._id !== id));
  
          if (success) {
              handleSuccess('Item deleted successfully');
          } else if (error) {
              const details = error?.details?.[0]?.message || error?.message || 'An error occurred';
              handleError(details);
          }
      } catch (err) {
          // Handle network or server errors
          handleError(err?.response?.data?.message || 'Failed to delete item');
      }
  };
  
   

    useEffect(()=>{
        getProduct();
    },[])

    const [loggedInUser,setloggedInUser]=useState([]);
    const navigate=useNavigate();
    
    useEffect(() => {
        const user = localStorage.getItem('loggedInUser');
        setloggedInUser(user || ''); // Ensure it's a string, or set to an empty string if not found
      }, []);

      const AddToCart = (productId) => {
        // Add item to cart by setting `inCart` to true
        setItem((prevItems) =>
          prevItems.map((product) =>
            product._id === productId ? { ...product, inCart: true } : product
          )
        );
        toast.success('Item added to cart!');
      };
      const findLength = item.filter((product) => product.inCart).length;

      
    const handleLogOut=(e)=>{
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
         handleSuccess('User logged successfully');
         
        setTimeout(()=>{
            navigate('/login')
        },1000)
    }

  return (
    <>
    <useContextApi.Provider value={{item,handleDelete,AddToCart,findLength,loggedInUser,handleLogOut}}>
        {children}
    </useContextApi.Provider>
    </>
  )
}

export default AllContext