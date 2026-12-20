
import subjectModel from "../schema/subject.schema.js";


export const getCourse  = async(req,res)=>{
   try{
       const {classId}= req.params;

      const getCourseData= await subjectModel.
      find({
         class_name:classId,
         isSubAvailable:true 
      }).
      select({
         subject_name:1,
         chapter:1
      }).
      populate({
         path:"chapter",
         match:{isChapAvailable:true},
         select: {
            subject_name:1,
            chapter_name:1,
             chapter_title:1,
             chapter_image:1,
             class_name:1,
             new:1
         }
      }).
      lean()

     if(!getCourseData|| !getCourseData.length) return res.status(401).json({
          success:false,
          message:"Something went wrong"
         })

      res.status(200).json({
         success:true,
         result:getCourseData
      })

   }
catch(err){

   res.status(500).json({
      success:false,
      message:"Server Error please try again later"
   })
}
}
   