const express=require('express');
const mongoose=require('mongoose');
const config=require('./config');
const {userRouter}=require('./routes/user');
const {courseRouter}=require('./routes/course');
const {adminRouter}=require('./routes/admin'); 
const {authRouter}=require('./routes/authroute');  
const app=express();

app.use(express.json());  
app.use('/auth',authRouter);
app.use('/user',userRouter);
app.use('/admin',adminRouter);  
app.use('/course',courseRouter);

const connectDB=async()=>{
    try{
        await mongoose.connect(config.DATABASE_URL);  
        console.log('Connected to MongoDB:'+config.DATABASE_URL);       
        app.listen(config.PORT,()=>{
            console.log('Server is running on port 3000');
        });
    }catch(err){
        console.log(err);
    }
}

connectDB();