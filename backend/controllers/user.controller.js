//Sign up
//login
//get profile

const User=require("../models/user.model")

exports.createUser=async (req,res,next) => {
    const user=await User.create(req.body)
    if (!user){
        return res.status(404).json({
            message:"Parameters not fulfilled",
            success:false
        })
    }
    return res.status(200).json({
        message:"User created successfully",
        success:true,
        user
    })
    
}
exports.getAllUsers=async (req,res,next) => {
    const user=await User.find()
    if (!user){
        return res.status(404).json({
            message:"Users not found",
            success:false
        })
    }
    return res.status(200).json({
        message:"Users found successfully",
        success:true,
        user
    })
}
exports.getUser=async (req,res,next) => {
    const user=await User.findById(req.params.id)
    if (!user){
        return res.status(404).json({
            message:"User not found",
            success:false
        })
    }
    return res.status(200).json({
        success:true,
        message:"User found successfully",
        user
    })
}
exports.updateUser=async (req,res,next) => {
    const user=await User.findById(req.params.id)
    if (!user){
        return res.status(404).json({
            message:"User not found",
            success:false
        })
    }
    user=await User.findByIdAndUpdate(req.params.id,req.body,{
        new:true,
        runValidators:true,
        useFindAndModify:false
    })
    return res.status(200).json({
        message:"Blog updated successfully",
        success:true,
        user
    })
}
exports.login=async (req,res,next) => {
    const {username,email,password}=req.body
    if (!username && !email){
        return res.status(404).json({
            message:"Email or Username is mandatory",
            success:false
        })
    }
    if (!password){
        return res.status(404).json({
            message:"Password is required",
            success:true
        })
    }
    let user=await User.findOne({username})
    if (!user){
        user=await user.findOne({email})
        if(!user){
            return res.status(404).json({
                success:false,
                message:"Username or Email is incorrect"
            })
        }
    }
    const isPasswordMatched=await user.comparePassword(password)
    if (!isPasswordMatched){
        return res.status(404).json({
            success:false,
            message:"Password does not match"
        })
    }
    return res.status(200).json({
        success:true,
        message:"User logged in successfully",
        user
    })
}