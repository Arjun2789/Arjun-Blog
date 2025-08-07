// Title-str(req) content-str(req), created at ,updated at ,user
const mongoose=require("mongoose")
const blogSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        minlength:[5,"BLog title cannot be under 5 charecters"],
        maxlength:[50,"Blog title cannot be over 50 charecters"],
        trim:true
    },
    content:{
        type:String,
        required:true,
        minlength:[100,"Blog should be over a hundred charecters"]
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    updatedAt:{
        type:Date,
        default:Date.now
    }
})
module.exports=mongoose.model("Blog",blogSchema)