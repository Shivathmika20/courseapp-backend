const {Router}=require('express');//all teh user related routes will be here
const adminRouter=Router(); 
const {authenticateJwt,requireRole}=require('../middleware/auth');
const {course}=require('../db');
const { z }=require('zod');

const schema=z.object({
    title:z.string().min(3).max(30),
    description:z.string().min(3).max(100),
    price:z.number().min(0),
    imageUrl:z.string().regex(/^(ftp|http|https):\/\/[^ "]+$/,{message:"Invalid URL"})
});

adminRouter.post('/courses',authenticateJwt,requireRole('admin'),async (req,res)=>{

    try{
        const adminUser=req.user;
        // console.log(adminUser.id);
        const result=schema.safeParse(req.body);
        if(!result.success){
            return res.status(400).json({message:result.error.message});
        }
        
        const {title,description,price,imageUrl}=req.body;
        await course.create({
            title:title,
            description:description,
            price:price,
            imageUrl:imageUrl,
            creatorId:adminUser.id
        })
        res.status(201).json({message:"Course created successfully"})
    }
    catch(err){

        res.status(500).json({message:err.message});
    }
});

adminRouter.get('/courses',authenticateJwt,requireRole('admin'),async (req,res)=>{
    const adminUser=req.user;
    const courses= await course.find({creatorId:adminUser.id});
    res.json({courses:courses});
}); 

adminRouter.put('/courses/:courseId',authenticateJwt,requireRole('admin'),async(req,res)=>{
    try{
        const result=schema.safeParse(req.body);
        if(!result.success){
            return res.status(400).json({message:result.error.message});
        }
        const courseId=req.params.courseId;
        const updatedCourse=await course.findByIdAndUpdate(
            courseId,
           {
             $set:req.body
           },
            { new: true }
        ) 
        if(!updatedCourse){
            return res.status(404).json({message:"Course not found"});
        }

        res.json({message:"Course updated successfully",course:updatedCourse});//by default 200
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
    
});


adminRouter.delete('/courses/:courseId',authenticateJwt,requireRole('admin'),async (req,res)=>{
    try{
       
        const courseId=req.params.courseId;
        const updatedCourse=await course.deleteOne(
            {_id:courseId}
        )
        
        if(updatedCourse.deletedCount===0){
            return res.status(404).json({message:"Course not found"});
        }
        res.json({message:"Course deleted successfully",});//by default 200
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
     
});

module.exports={adminRouter};
