const {Router}=require('express');//all teh user related routes will be here
const {authenticateJwt,requireRole}=require('../middleware/auth');
const { purchase } = require('../db');
const userRouter=Router(); //router()


userRouter.get('/purchases',authenticateJwt,requireRole('user'),async (req,res)=>{
    const userInfo=req.user;
    const userId=userInfo.id;
    const purchases=await purchase.find({userId}).populate('courseId')

    if(!purchases || purchases.length===0){
        return res.status(404).json({message:"No purchases found"});
    }

    res.json({purchases:purchases.map(p=>p.courseId)});
});//it displayes the courses purchased by the user




module.exports={userRouter};



