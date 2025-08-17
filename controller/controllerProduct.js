const mongoose = require("mongoose");
const importedModel = require("../model/modelProduct");
const products = importedModel.exportedModel;

// Helper to check valid ObjectId
const validateId = (id) => mongoose.Types.ObjectId.isValid(id);

// Public routes
exports.getAllProduct = async (req, res) => {
  try {
    const result = await products.find();
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getOneProduct = async (req, res) => {
  try {
    const id = req.params.id;
    if (!validateId(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const result = await products.findById(id);
    if (!result) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Admin-only routes (these need admin middleware in routes)
exports.postProduct = async (req, res) => {
  try {
    // Enhanced validation
    const { image, company, current_price } = req.body;
    
    if (!image || !company || current_price === undefined || current_price === null) {
      return res.status(400).json({ 
        message: "Missing required fields: image, company, and current_price are required" 
      });
    }

    // Validate price
    if (Number(current_price) < 100) {
      return res.status(400).json({ 
        message: "Current price cannot be below 100" 
      });
    }

    // Create new product with validated data
    const productData = {
      image: image.trim(),
      company: company.trim(),
      current_price: Number(current_price),
      item_name: req.body.item_name ? req.body.item_name.trim() : undefined,
      original_price: req.body.original_price ? Number(req.body.original_price) : undefined,
      discount_percentage: req.body.discount_percentage ? Number(req.body.discount_percentage) : undefined,
    };

    const addedProduct = new products(productData);
    const result = await addedProduct.save();
    
    res.status(201).json({
      message: "Product created successfully",
      product: result
    });
  } catch (err) {
    console.error("Product creation error:", err);
    
    // Handle mongoose validation errors
    if (err.name === 'ValidationError') {
      const errorMessages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ 
        message: "Validation error", 
        errors: errorMessages 
      });
    }
    
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.replaceOrPutProduct = async (req, res) => {
  try {
    const id = req.params.id;
    if (!validateId(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    // Validate required fields for replacement
    const { image, company, current_price } = req.body;
    if (!image || !company || current_price === undefined) {
      return res.status(400).json({ 
        message: "Missing required fields for product replacement" 
      });
    }

    const result = await products.findOneAndReplace(
      { _id: id }, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!result) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({
      message: "Product replaced successfully",
      product: result
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errorMessages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ 
        message: "Validation error", 
        errors: errorMessages 
      });
    }
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.updateOrPatchProduct = async (req, res) => {
  try {
    const id = req.params.id;
    if (!validateId(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const result = await products.findOneAndUpdate(
      { _id: id }, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!result) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({
      message: "Product updated successfully",
      product: result
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errorMessages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ 
        message: "Validation error", 
        errors: errorMessages 
      });
    }
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.deleteOneProduct = async (req, res) => {
  try {
    const id = req.params.id;
    if (!validateId(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const result = await products.findByIdAndDelete(id);
    if (!result) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ 
      message: "Product deleted successfully", 
      product: result 
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};