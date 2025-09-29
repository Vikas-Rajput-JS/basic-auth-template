const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        
    },
    email:{
        type:String,
        required:true
    },
      secret:{
        type:String,
    },
    password:{
        type:String,
        required:true
    }
},{
    timestamps:true
})


userSchema.methods.isPasswordMatch = async function (password) {
    const user = this;
    return bcrypt.compare(password,user.password)
}

userSchema.pre("save",async function(next){
    const user = this;
    if(user.isModified("password")){
        user.password = await bcrypt.hash(user.password,8)
    }
    next()
})

const User = new mongoose.model("User",userSchema)
module.exports = User