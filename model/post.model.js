const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        
    },
    description:{
        type:String,
        required:true
    },
    user:{
        type:mongoose.Schema.ObjectId,
        required:true,
        ref:"User"
    }
},{
    timestamps:true
})




const Posts = new mongoose.model("Posts",postSchema)
module.exports = Posts