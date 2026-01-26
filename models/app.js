import mongoose from "mongoose";

const taskSchema= new mongoose.Schema({
    title:{type:String,
    required:true},
    status:{
        type:String,
        enum:["To Do","In Progress","Done"],
        default:"To Do",
    }

});

const appSchema= new mongoose.Schema({
    name:{type:String,
        required:true},
    tasks: [taskSchema],
});

export default mongoose.model("Project",appSchema);


