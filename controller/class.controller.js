
import classModel from "../schema/class.schema.js";

export const getClass = async(req,res)=>{
    try{
       const classData = await  classModel.find();
        if(!classData) return res.status(404).json({success:false, message:"class-name not found"})
        res.json({success:true, result:classData});
    }
    catch(err){
       res.status(500).json({success:false, message:"Server Error please try again later"})
    }
     
}


export const createClass = async(req,res)=>{
   try{
     const newClassData = await classModel.insertMany(req.body).lean()

     if(!newClassData) return res.status(401).json({
        success:false, 
        message:"Something went wrong"
    });

     res.json({
        success:true,
        result:newClassData
    });

   }
   catch(err){
       res.status(500).json({
        success:false, 
        message:"Server Error please try again later"
    })
    
   }
}

