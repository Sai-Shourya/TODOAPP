import express from "express";
import mongoose from "mongoose";
import project from "./models/app.js";

const app=express();
const PORT=3000;

app.set("view engine","ejs");
app.use(express.json())
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));

async function startServer(){
   await mongoose.connect("mongodb://127.0.0.1:27017/statusTracker");
   console.log("Connected to MongoDB");
   app.listen(PORT,()=>{
    console.log(`Running at http://localhost:${PORT}`)
})
} 

app.get("/",async(req,res)=>{
    const projects= await project.find();
    res.render("index",{projects});
});

app.post("/add-project", async (req, res) => {
    console.log(req.body)
    const {name} = req.body;
    console.log(name)
  await project.create({ name: name });
  res.redirect("/");
});

app.post("/delete-project/:id", async(req,res)=>{
    await project.findByIdAndDelete(req.params.id);
    res.redirect("/");
});

app.post("/add-task/:id", async(req,res)=>{
    const findingproject= await project.findById(req.params.id);
    findingproject.tasks.push({title: req.body.taskName});
    await findingproject.save();
    res.redirect('/');
});

app.post("/update-task/:pid/:tid", async(req,res)=>{
    const findingproject= await project.findById(req.params.pid);
    const task= findingproject.tasks.id(req.params.tid);
    task.status = req.body.status;
    await findingproject.save();
    res.redirect('/');

});

app.post("/delete-task/:pid/:tid",async(req,res)=>{
   const {pid,tid} =req.params;
   const findingproject= await project.findById(pid);
   findingproject.tasks.id(tid).deleteOne();
   await findingproject.save();
   res.redirect("/");
});



startServer();

