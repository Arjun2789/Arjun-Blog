const app=require("./app")
const dotenv=require("dotenv")
const connectDatabase=require("./config/database")

dotenv.config({path:"./config/config.env"})
connectDatabase()

const port=process.env.PORT

const server=app.listen(port,()=>{
    console.log("Server is running on port",port)
})