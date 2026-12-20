import chapterModel from "../schema/chapter.schema.js";

export const getNotes = async(req,res)=>{
    try{
        const getNotesData= await chapterModel.
         find({
            'notes.english':{$ne:null}
          }).
         sort({
            chapterOrder:1,
            chapter_number:1
            }).
        select({
            subject_name:1,
            chapter_name:1,
            notes:1
        }).
        lean()

          res.status(200).json({
            success:true,
            result:getNotesData
            });
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:"Server Error please try again later"
        });
    }
}


