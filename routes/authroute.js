const {Router}=require('express');
const jwt=require('jsonwebtoken');
const{ z }=require('zod');
const bcrypt = require('bcrypt');
const { userModel } =require('../db');

const authRouter=Router();



const signupSchema=z.object({
        email:z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/,{message:"Invalid email"} ),
        password:z.string().min(6).max(14)
        .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,14}$/,{message:"must contain at least one uppercase, one lowercase, one number and one special character"}),
        firstName:z.string().min(3).max(20),
        lastName:z.string().min(3).max(20),
    });

authRouter.post('/signup',async (req,res)=>{

    const result=signupSchema.safeParse(req.body)
    if(!result.success){
        return res.status(400).json({message:result.error.message});
    }
    try{
        const {email,password,firstName,lastName}=req.body;
        const existingUser= await userModel.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }
        const hashedPassword= await bcrypt.hash(password,4);
        await userModel.create(
            {
                email:email,
                password:hashedPassword,
                firstName:firstName,
                lastName:lastName,
                role:'user'
            }
        )
        res.status(200).json({message:"User created successfully"});
    }
    catch(err){
        res.status(500).json({message:err.message});
    }

    
});

authRouter.post('/signin',async (req,res)=>{
    const {email,password,firstName,lastName}=req.body;
    const user= await userModel.findOne({email});
    if(user)
    {
        const isPasswordValid= await bcrypt.compare(password,user.password);    
        if(isPasswordValid)
        {
            const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET);
            res.status(200).json({message:"Login successful",token:token});
        }
        else{
            res.status(401).json({message:"Invalid password"});
        }
    }
    else{
        res.status(404).json({message:"User not found signup first"});
    }
});


module.exports={authRouter};