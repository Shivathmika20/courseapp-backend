const mongoose=require('mongoose');
const Schema=mongoose.Schema;
const ObjectId=Schema.ObjectId;


const userSchema=new Schema({
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    firstName:String ,
    lastName:String,
    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    }

})


const courseSchema=new Schema({
    title:{type:String,required:true,unique:true},
    description:{type:String,required:true},    
    price:Number,
    imageUrl:String,
    creatorId:ObjectId,
})


const purchaseSchema=new Schema({
    courseId:{type:ObjectId,ref:"courses"},
    userId:{type:ObjectId,ref:"users"},
    purchaseDate:{type:Date,default:Date.now}
})


const userModel=mongoose.model('users',userSchema);
// const admin=mongoose.model('admin',adminSchema);
const course=mongoose.model('courses',courseSchema);
const purchase=mongoose.model('purchases',purchaseSchema);

module.exports={userModel,course,purchase};