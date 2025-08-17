import React, { useState, useEffect } from "react";
import axios from "axios";
import { handleSuccess, handleError } from "./Utilis";

const ProductForm = ({ fetchProducts, editingProduct, setEditingProduct }) => {
  const [formData, setFormData] = useState({
    image: "",
    company: "",
    item_name: "",
    original_price: "",
    current_price: "",
    discount_percentage: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        image: editingProduct.image || "",
        company: editingProduct.company || "",
        item_name: editingProduct.item_name || "",
        original_price: editingProduct.original_price || "",
        current_price: editingProduct.current_price || "",
        discount_percentage: editingProduct.discount_percentage || "",
      });
    } else {
      setFormData({
        image: "",
        company: "",
        item_name: "",
        original_price: "",
        current_price: "",
        discount_percentage: "",
      });
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.image.trim()) {
      handleError("Image URL is required");
      return false;
    }
    if (!formData.company.trim()) {
      handleError("Company name is required");
      return false;
    }
    if (!formData.current_price || Number(formData.current_price) < 100) {
      handleError("Current price must be at least 100");
      return false;
    }
    if (formData.discount_percentage && (Number(formData.discount_percentage) < 0 || Number(formData.discount_percentage) > 100)) {
      handleError("Discount percentage must be between 0 and 100");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        handleError("You must be logged in as admin");
        setIsLoading(false);
        return;
      }

      // Prepare data with proper number conversion
      const submitData = {
        image: formData.image.trim(),
        company: formData.company.trim(),
        item_name: formData.item_name.trim() || undefined,
        original_price: formData.original_price ? Number(formData.original_price) : undefined,
        current_price: Number(formData.current_price),
        discount_percentage: formData.discount_percentage ? Number(formData.discount_percentage) : undefined,
      };

      console.log("Submitting data:", submitData); // Debug log

      if (editingProduct) {
        const response = await axios.put(
          `http://localhost:8080/products/${editingProduct._id}`,
          submitData,
          { 
            headers: { 
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            } 
          }
        );
        console.log("Update response:", response.data);
        handleSuccess("Product updated successfully");
      } else {
        const response = await axios.post(
          "http://localhost:8080/products", 
          submitData,
          {
            headers: { 
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
          }
        );
        console.log("Create response:", response.data);
        handleSuccess("Product added successfully");
      }

      fetchProducts();
      setEditingProduct(null);
      
      // Reset form
      setFormData({
        image: "",
        company: "",
        item_name: "",
        original_price: "",
        current_price: "",
        discount_percentage: "",
      });

    } catch (err) {
      console.error("Form submission error:", err.response?.data || err);
      const errorMessage = err.response?.data?.message || 
                          err.response?.data?.errors?.join(', ') ||
                          "Operation failed";
      handleError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header">
        <h5>{editingProduct ? "Update Product" : "Add New Product"}</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Image URL *</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="form-control"
                  required
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Company *</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company Name"
                  className="form-control"
                  required
                />
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Item Name</label>
                <input
                  type="text"
                  name="item_name"
                  value={formData.item_name}
                  onChange={handleChange}
                  placeholder="Product Name"
                  className="form-control"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Current Price *</label>
                <input
                  type="number"
                  name="current_price"
                  value={formData.current_price}
                  onChange={handleChange}
                  placeholder="Minimum 100"
                  className="form-control"
                  min="100"
                  step="0.01"
                  required
                />
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Original Price</label>
                <input
                  type="number"
                  name="original_price"
                  value={formData.original_price}
                  onChange={handleChange}
                  placeholder="Original Price"
                  className="form-control"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Discount %</label>
                <input
                  type="number"
                  name="discount_percentage"
                  value={formData.discount_percentage}
                  onChange={handleChange}
                  placeholder="0-100"
                  className="form-control"
                  min="0"
                  max="100"
                />
              </div>
            </div>
          </div>

          <div className="d-flex gap-2">
            <button 
              type="submit" 
              className="btn btn-success"
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : (editingProduct ? "Update Product" : "Add Product")}
            </button>

            {editingProduct && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setEditingProduct(null)}
                disabled={isLoading}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;