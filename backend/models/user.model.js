// user name-str(req),password-str(req),e-mail-string(req),created at,updated at
const mongoose=require("mongoose")
const validator=require("validator")
const bcrypt=require("bcryptjs")

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        maxlength:[50,"User Name cannot be over 50 charecters"],
        trim:true
    },
    password:{
        required:true,
        type:String,
        minlength:[8,"Password should be over 8 charecters"],
        trim:true,
        validate:validator.isStrongPassword
    },
    email:{
        type:String,
        required:true,
        type:String,
        trim:true,
        validate:validator.isEmail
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
userSchema.pre("save",async function (next) {
    if (!this.isModified("password")){
        next()
    }
    this.password=await bcrypt.hash(this.password,12)
})
userSchema.methods.comparePassword=async function (enteredpassword) {
    return await bcrypt.compare(enteredpassword,this.password)
}
module.exports=mongoose.model("User",userSchema)