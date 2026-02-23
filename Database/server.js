// server start krna 
// database connect krna
require("dotenv").config();
const app = require("./src/app");
const connectToDb = require("./src/config/Database");
const mongoose=require("mongoose");

connectToDb();
app.listen(3000,()=>{
    console.log("Server is running!");
    
})