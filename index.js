// index.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const axios = require('axios');   // For verifying payment
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const authRoutes = require("./router/userRouter");
const productRoutes = require("./router/router");

app.use('/auth', authRoutes);
app.use('/products', productRoutes); // Product routes

// -------------------------
// ✅ eSewa Routes
// -------------------------

// Success callback from eSewa
// Success callback from eSewa
app.get("/payment-success", async (req, res) => {
  const { oid, amt } = req.query; // oid = transaction id, amt = total amount

  try {
    // Verify transaction with new eSewa API
    const verify = await axios.get("https://rc.esewa.com.np/api/epay/transaction/status/", {
      params: {
        product_code: "EPAYTEST",  // Sandbox Merchant Code
        total_amount: amt,         // Total amount paid
        transaction_uuid: oid      // Transaction ID sent from frontend
      }
    });

    // eSewa returns JSON; check status field
    if (verify.data.status === "SUCCESS") {
      res.send("✅ Payment Verified Successfully!");
    } else {
      res.send("❌ Payment Verification Failed!");
    }

  } catch (err) {
    console.error("Verification error:", err.message);
    res.status(500).send("Error verifying payment");
  }
});

// Failure callback from eSewa
app.get("/payment-failure", (req, res) => {
  res.send("❌ Payment Failed or Cancelled");
});

// -------------------------

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const PORT = parseInt(process.env.PORT) || 8080;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
