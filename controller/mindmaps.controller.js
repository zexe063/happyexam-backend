import chapterModel from "../schema/chapter.schema.js";

export const getMindmaps = async(req,res)=>{
    try{
        const getMindmapsData= await chapterModel.
           find({
            'mindmaps.english':{$ne:null}
            }).
           sort({
            chapterOrder:1,
            chapter_number:1
            }).
            select({
               subject_name:1,
               chapter_name:1,
               mindmaps:1
            }).
            lean()

        res.status(200).json({
        success:true,
        result:getMindmapsData
    });
    
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:"Server Error please try again later"
        });
    }
}




