

import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
    class_name:{
        type:Number,
        required:true
    },
    subject:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"subject"
    }]
},{timestamps:true});



const classModel =  mongoose.model("class", classSchema);
export default classModel;