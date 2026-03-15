import mongoose, { model } from "mongoose";

const userSchema=mongoose.Schema({
    fullname:{
        type:String,
        required:true
    },
     email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    confirmpassword:{
        type:String
    }
},{timestamps:true}) // it contains createdate and updatedate

const User=mongoose.model("User",userSchema)
export default User;