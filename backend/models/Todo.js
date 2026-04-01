import mongoose, { Schema } from "mongoose";

const todoSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    Details:{
    type:String,
    require:true
    },
    isCompleted:{
    type:Boolean,
    default:false
    },
},  
{timestamps : true});
const Todo=mongoose.model("Todo",todoSchema);
export default Todo;