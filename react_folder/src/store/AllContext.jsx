import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { handleSuccess, handleError } from '../components/Utilis'; // ✅ ADDED import
import { toast } from 'react-toastify'; // ✅ ADDED import

export const useContextApi = createContext({
    item: [],
    setItem: () => {}, // ✅ ADDED
    AddToCart: () => {},
    handleDelete: () => {},
    findLength: 0,
    loggedInUser: '',
    handleLogOut: () => {},
});

const AllContext = ({ children }) => {
    const [item, setItem] = useState([]);
    const [loggedInUser, setLoggedInUser] = useState(''); // ✅ FIXED: String not array
    const navigate = useNavigate();

    const getProduct = async () => {
        try {
            const res = await axios.get('http://localhost:8080/products');
            setItem(res.data);
            console.log(res.data);
        } catch (err) {
            handleError('Failed to fetch products');
        }
    };

    const handleDelete = async (id) => {
        if (!id) {
            handleError('Invalid item ID');
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const res = await axios.delete(`http://localhost:8080/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setItem(item.filter(p => p._id !== id));
            handleSuccess('Item deleted successfully');
        } catch (err) {
            handleError(err?.response?.data?.message || 'Failed to delete item');
        }
    };

    useEffect(() => {
        getProduct();
    }, []);

    useEffect(() => {
        const userStr = localStorage.getItem('loggedInUser');
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                setLoggedInUser(user.name || ''); // ✅ FIXED: Get name from parsed object
            } catch (error) {
                setLoggedInUser('');
            }
        }
    }, []);

    const AddToCart = (productId) => {
        setItem((prevItems) =>
            prevItems.map((product) =>
                product._id === productId ? { ...product, inCart: true } : product
            )
        );
        toast.success('Item added to cart!');
    };

    const findLength = item.filter((product) => product.inCart).length;

    const handleLogOut = (e) => {
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
        handleSuccess('User logged out successfully');

        setTimeout(() => {
            navigate('/login');
        }, 1000);
    };

    return (
        <useContextApi.Provider value={{
            item,
            setItem,      // ✅ ADDED
            handleDelete,
            AddToCart,
            findLength,
            loggedInUser,
            handleLogOut
        }}>
            {children}
        </useContextApi.Provider>
    );
};

export default AllContext;