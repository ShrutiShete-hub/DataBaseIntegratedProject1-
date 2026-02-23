// server create & config krna
const express = require('express');
const model=require("./models/Note.model");
const app=express()
const path=require("path")
const cors=require("cors")
app.use(cors())
app.use(express.static(path.join("./public")))
app.use(express.json())

app.post("/note",async (Req,res)=>{
    const{title,description,age}=Req.body;

      const model1=await model.create({
        title,description,age
    })
    res.status(201).json({
        message:"note created",
        note:model1
    })
})

app.get("/note",async(req,res)=>{
  const data=  await model.find()
  res.status(200).json({
    message:"all data",
    data
  })
})

app.delete("/note/:id",async(req,res)=>{
    const id= req.params.id
    console.log(id);
    await model.findByIdAndDelete(id)
    res.status(200).json({
        message:"note deleted"
    })
})

app.patch("/note/:id",async(req,res)=>{
    const id= req.params.id
    const {title}=req.body;
    await model.findByIdAndUpdate(id,{title})
    res.status(200).json({
        message:"note updated"
    })
})
app.use('*name',(req,res)=>{
    res.sendFile(path.join(__dirname,"..","/public/index.html"))})
 module.exports=app

