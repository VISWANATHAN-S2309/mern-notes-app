const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const notes=require("./notes");
const app=express();
app.use(express.json());
app.use(cors());
mongoose.connect("mongodb://localhost:27017/Notes");

app.post("/createnote",async(req,res)=>{
    const{title,description}=req.body;
    console.log(title);
     try{
        const note=await notes.create({
            title,
            description
        });
        res.json(note);
     }
     catch(err){
        res.status(500).json({error:"cant create note",err});
     }
})
app.get("/getnote",async(req,res)=>{
    try{
       const note=await notes.find().sort({createdAt:-1});
       res.json(note);
    }
    catch(err){
        res.status(500).json({error:"cant get note",err});
    }
})

app.delete("/deletenote/:id",async(req,res)=>{
    const id=req.params.id;
    try{
       await notes.findByIdAndDelete(id);
       res.json({message:"deleted successfully"});
    }
    catch(err){
        res.status(500).json({error:"cant delete the note",err});
    }
})

app.put("/updatenote/:id",async(req,res)=>{
    const id=req.params.id;
     try{
        const response=await notes.findByIdAndUpdate(id,{
            title:req.body.title,
            description:req.body.description
        });
        res.json(response);

     }
     catch(err){
        res.status(500).json({error:"not able to update",err});
     }
})

const port=5500;
app.listen(port,()=>{
    console.log("App is running at port 5500");
})