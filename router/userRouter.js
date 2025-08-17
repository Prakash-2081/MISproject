// router/userRouter.js
const express = require('express');
const router = express.Router();

// Import validation middleware
const { signupValidation, loginValidation } = require('../middleWares/authValidation');

// Import controllers - MAKE SURE these are imported correctly
const { signUp, login } = require('../controller/controllerUser'); // Adjust path as needed

// Auth routes
router.post('/signup', signupValidation, signUp);
router.post('/login', loginValidation, login);

// Export the router
module.exports = router;