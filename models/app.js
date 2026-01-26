import mongoose from "mongoose";

const taskSchema= new mongoose.Schema({
    title:String,
    status:{
        type:String,
        enum:["To Do","In Progress","Done"],
        default:"To Do",
    }

});

const appSchema= new mongoose.Schema({
    name:String,
    tasks: [taskSchema],
});

module.exports=mongoose.model("Project",appSchema);


