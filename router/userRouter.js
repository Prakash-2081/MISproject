const express=require('express');
const { signupValidation, loginValidation } = require('../middleWares/authValidation');
const { signUp, login } = require('../controller/controllerUser');
const Router=express.Router();

Router.post('/login',loginValidation,login)
.post('/signUp',signupValidation,signUp)
exports.exportedRouter2=Router
