import React, { useContext, useState, useEffect } from "react";
import { useContextApi } from "../store/AllContext";
import ProductForm from "./ProductForm";
import axios from "axios";
import { handleSuccess, handleError } from "./Utilis";

const AdminDashboard = () => {
  const { item, setItem } = useContext(useContextApi);
  const [editingProduct, setEditingProduct] = useState(null);

  // Fetch products from backend with JWT token
  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8080/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setItem(res.data);
    } catch (err) {
      handleError(err?.response?.data?.message || "Failed to fetch products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`http://localhost:8080/products/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        handleSuccess("Product deleted");
        fetchProducts();
      } catch (err) {
        handleError(err?.response?.data?.message || "Delete failed");
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>

      <ProductForm
        fetchProducts={fetchProducts}
        editingProduct={editingProduct}
        setEditingProduct={setEditingProduct}
      />

      <div className="table-responsive">
        <table className="table table-striped mt-4">
          <thead className="table-dark">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Company</th>
              <th>Original Price</th>
              <th>Current Price</th>
              <th>Discount %</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {item.length > 0 ? (
              item.map((product) => (
                <tr key={product._id}>
                  <td>
                    <img 
                      src={product.image} 
                      width="50" 
                      height="50"
                      alt={product.item_name}
                      style={{ objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/50x50?text=No+Image';
                      }}
                    />
                  </td>
                  <td>{product.item_name || 'N/A'}</td>
                  <td>{product.company || 'N/A'}</td>
                  <td>${product.original_price || 'N/A'}</td>
                  <td>${product.current_price}</td>
                  <td>{product.discount_percentage || 0}%</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => setEditingProduct(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center">No products found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;