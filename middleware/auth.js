const jwt=require('jsonwebtoken');
const config=require('../config');

const authenticateJwt=(req,res,next)=>{
    const token=req.headers.authorization;
    if(!token){
        return res.status(401).json({message:"No token provided"});
    }
    try{
        const decoded=jwt.verify(token,config.JWT_SECRET);
        req.user=decoded;
        next();
    }
    catch(err){
        return res.status(403).json({message:"Invalid token"});
    }
}



const requireRole=(role)=>{
     return (req,res,next)=>{
        if(req.user.role===role){
            next();
        }
        else{
            res.status(403).json({message:"Forbidden:access denied"});
        }
    }
}
   


module.exports={authenticateJwt,requireRole};