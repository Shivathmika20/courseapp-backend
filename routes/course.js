const {Router}=require('express');//all teh user related routes will be here
const { authenticateJwt, requireRole } = require('../middleware/auth');
const {purchase} = require('../db');
const {course}=require('../db');
const courseRouter=Router(); //router()


courseRouter.get('/courses',authenticateJwt,requireRole('user'),async (req,res)=>{
    
    const courses=await course.find()
    if(!courses || courses.length===0){
        return res.status(404).json({message:"No courses found"});
    }
    res.json({courses:courses   
    });
});
//get all the courses whwen user wants to see all the courses

courseRouter.post('/purchase/:id',authenticateJwt,requireRole('user'),async (req,res)=>{
    const userInfo=req.user;
    // console.log(userInfo.id);
    const courseId=req.params.id;

    await purchase.create({
        courseId:courseId,
        userId:userInfo.id
    })

    res.send('Purchase successful');
});//when user purchase a course they hit tis endpoint




module.exports={courseRouter};



