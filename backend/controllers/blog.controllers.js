// create a blog
//get all blogs
//get one blog
//update a blog
//delete a blog
//get all blogs of one user
const Blog=require("../models/blog.model")

exports.createBlog=async(req,res,next)=>{
    const blog=await Blog.create(req.body)
    if (!blog){
        return res.status(404).json({
            success:false,
            message:"Required fields not found"
        })
    }
    return res.status(201).json({
        success:true,
        message:"Blog created successfully",
        blog
    })
}
exports.getBlogs=async (req,res,next) => {
    let blogs=await Blog.find()
    if (!blogs){
        return res.status(404).json({
            success:false,
            message:"Blogs not found"
        })
    }
    return res.status(201).json({
        success:true,
        message:"Blogs fetched successfully",
        blogs
    })
}
exports.getOneBlog=async (req,res,next) => {
    let blog=await Blog.findById(req.params.id)
    if (!blog){
        return res.status(404).json({
            success:false,
            message:"Blog not found"
        })
    }
    return res.status(200).json({
        success:true,
        message:"Blog fetched successfully",
        blog
    })
}
exports.updateBlog=async (req,res,next) => {
    let blog=await Blog.findById(req.params.id)
    if (!blog){
        return res.status(404).json({
            success:false,
            message:"Blog not found"
        })
    }
    blog=await Blog.findByIdAndUpdate(req.params.id,req.body,{
        new:true,
        runValidators:true,
        useFindAndModify:false
    })
    return res.status(200).json({
        success:true,
        message:"Blog updated successfully",
        blog
    })
}
exports.deleteBlog=async (req,res,next) => {
   let blog=await Blog.findById(req.params.id)
   if (!blog){
    return res.status(404).json({
        message:"Blog not found",
        success:false
    })
   } 
   blog=await Blog.findByIdAndDelete(req.params.id)
   return res.status(200).json({
    success:true,
    message:"Blog deleted successfully"
   })

}