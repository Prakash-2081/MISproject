const Usermodel=require('../model/User');
require("dotenv").config();
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

const signUp=async (req,res)=>{
    try{
        const {name,email,password}=req.body;
        const user=await Usermodel.findOne({email});
        if (user){
            return res.status(409).json({message: 'User is already exits'})
        }
        const userModel=new Usermodel({name,email,password});
        userModel.password=await bcrypt.hash(password,10);
        await userModel.save();
        res.status(201).json({message: 'Signup successfully',success: true})
    }
    catch(err){
        res.status(500).json({message: 'Internal server error',success: false})
    }
}


const login=async (req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await Usermodel.findOne({email});
        const errorMsg='Invalid Email or password '
        if (!user){
            return res.status(409).json({message: errorMsg,success: false})
        }
        const isPassEqual=await bcrypt.compare(password,user.password)

        if (!isPassEqual){
            return res.status(403).json({message: errorMsg,success: false})
        }

        const jwtToken=jwt.sign(
            {email:user.email,_id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: '24h'}
        )
        res.status(201).json({message: 'login Success',success: true,jwtToken,email,name:user.name})
    }
    catch(err){
        res.status(500).json({message: 'Internal server error',success: false})
    }
}

module.exports={signUp,login}