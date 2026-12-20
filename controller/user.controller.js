import mongoose from "mongoose"
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs"
import chapterModel from "../schema/chapter.schema.js";
import userModel from "../schema/user.schema.js";



export const getUser = async(req,res)=>{
   try{
   const {email,password} = req.body;
   if(!email || !password) return res.status(400).json({
      success:false,
      message:"userId and Password is required"
   });
 
    const user = await userModel.
    findOne({email:email}).
    populate({
      path:"recommendedChapter",
      select:"-level"
   }).
   select("+password").
   lean();

    if(!user) return res.status(401).json({
      success:false,
      message:"email and password are invalid"
      })

   const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch) return res.status(401).json({
      success:false,
      message:"email and password are invalid"
   });
    
   // Delete user password to prevenet from hacker
    delete user.password;

   //  Signed encrypted token
   const token = jwt.sign({userId:user._id}, process.env.SECRET_KEY, {expiresIn:"30d"});

   // Seng cookie to frontend
   res.cookie('userId', token, {
      httpOnly:true, 
      secure:false, 
      sameSite:"lax", 
      maxAge:30*24*60*60*1000, path:"/"
   });

   // Final Success Response
   res.status(200).json({
      success:true,
      result:user
   });

 
 }
 catch(err){
   console.log(err)
   res.status(500).json({
      success:false,
      message:"Server Error. please try again later",
   })
}
}


export const verifyUser = async(req,res)=>{
   try{

    const userId = req.userId;

    const verifiedUserData  = await userModel.
       findById(userId).
       populate({
         path:"recommendedChapter",
         select:"-level"
      }).
      lean();

    if(!verifiedUserData) return res.status(404).json({
      success:false,
       message:"User not found"
      });

    res.status(200).json({
      success:true,
      result:verifiedUserData
   });

   }
   catch(err){
      res.status(500).json({
         success:false,
         message:"Server Error. please try again later"
      });
   }
}


export const createUser = async(req,res)=>{
   try{

       const password =  await bcrypt.hash(req.body.password, 10);

    const UserRegistrationData  = {
      ...req.body, 
      password:password, 
      hearts:5,
      HEP:0,  
      isPremium:false,
      questionAttempt:0
   };
     const ExistedUser = await userModel.findOne({email:UserRegistrationData.email});

   // Check user is alredy registered
     if(ExistedUser) return res.status(409).json({
      success:false,
      message:"User already registered"
      })
      
      const chapters = await chapterModel.find();

      // Create randome 5 chapterrs for reccomendation
      const recommendedChapter = Array.from(Array(5), ()=> chapters[Math.floor(Math.random()*16)]?._id)

      // Assign to user data
      Object.assign(UserRegistrationData, {recommendedChapter})

    const newUser = await new userModel(UserRegistrationData);
    if(!newUser) return res.status(401).json({
      success:false, 
      message:"Something went wrong"
   });   

   // Create encrypted token
    const token = jwt.sign({userId:newUser._id}, process.env.SECRET_KEY, {expiresIn:'30d'});
    await newUser.save()

   // Populate reccomended chapter
   const newuserData = await userModel.
   findById(newUser._id).
   populate({
      path:"recommendedChapter",
      select:"-level"
   }).
   lean();

   // Sending cookie to frontend
     res.cookie('userId', token, {
      httpOnly:true, 
      secure:false, 
      sameSite:"lax", 
      maxAge:30*24*60*60*1000, 
      path:"/"
   });
   
   // Sending success response
   res.status(200).json({
      success:true,
      result:newuserData
      });
     
   
   }
   catch(err){
     
      res.status(500).json({
        success:false,
        message:"Server Error. please try again later"
      })
    
      
   }
   
}

// USER PROGRESS UPDATE

export const progressEvent= async(req,res)=>{

try{

  const userId = req.userId;
  
   const {action} = req.body
 if(!action || !userId) return  res.status(400).json({
   success:false, 
   message:"Action or userId missing in request."
});
 

 switch(action){
    case 'HEART-LOST':
        const userHeartLostData = await userModel.findOneAndUpdate(
          {
          _id:userId,
          hearts:{$gt:0}
          },

          {
            $inc:{hearts:-1}
         },

         {
         new:true, 
         runValidators:true
          }

         ).select({hearts:1})
            
       res.status(200).json({
         action:"HEART-LOST",
         result:userHeartLostData
      });
     
    

      break;

      case 'HEART-REFILL':
       
           const userHearRefillData = await userModel.findOneAndUpdate(
            {
           _id: userId,
            hearts:{$lte:5}
            },
            {
               $inc:{hearts:5}
            }, 
            {
               new:true,  
               runValidators:true
            }
              ).select({hearts:1})
              
          res.status(200).json({
            action:"HEART-REFILL", 
            result:userHearRefillData
         })
      
      
      break;

         case  'LEVEL-COMPLETED':
         const payload = req.body?.payload;

         if(!payload) return res.status(404).json({
            success:false, 
            message:"Payload is not defined"
         });

        const user = await userModel.findById(userId).select("+courseCompleted")

        if(!user) return res.status(404).json({
         success:false, 
         message:"user not found"
      });

      // Finding chapter
        const chapterResult = await chapterModel.
        findOne({
         'chapter_name.english': payload.chapter_name
      })

        if(!chapterResult) return res.status(404).json({
         success:false,
         message:"chapter is not valid"
         })

        const chapterId = chapterResult._id.toString();
        const chapter = user.courseCompleted.find((item)=>chapterId === item.chapterId);
   
          if(chapter){        
            const alreadyCompleted = chapter.levels.includes(payload.levelId);
         
             if(!alreadyCompleted){
               const updatedData = await userModel.findOneAndUpdate(
                  {
                     _id:userId, 
                     "courseCompleted.chapterId": chapterId
                  }, 
                  
                  {
                     $push:{'courseCompleted.$.levels':payload.levelId},
                     $inc:{HEP:payload.HEP,questionAttempt:10}
                     
                     
                  },
            
                  {new:true}
                  
               ).
               select("+courseCompleted")   
                if(!updatedData) return res.status(401).json({
                  success:false,
                  message:"Something went wrong in existing level update"
               })

              const sortChapter = updatedData.courseCompleted.sort((a,b)=> b.levels.length - a.levels.length).slice(0,5).map((item)=> new mongoose.Types.ObjectId(item.chapterId))

            const newRecommendeChapter = updatedData.recommendedChapter;
            newRecommendeChapter.splice(0, sortChapter.length, ...sortChapter);
            

             const userUpdateData = await userModel.findByIdAndUpdate(
                     userId, 
                     {
                      $set:{
                     recommendedChapter:newRecommendeChapter
                      }
                     }, 

                     {new:true}
                  )
                 
                  return res.status(200).json({ 
                        action:"LEVEL-COMPLETED", 
                        success:true, message:"Existing chapter level is Updated", 
                        result:{ 
                           HEP:updatedData.HEP, 
                           questionAttempt:updatedData.questionAttempt
                        }
                        });               
                  }  
          }
          else{
             const chapterData = {chapterId:chapterId, chapter_name:{...chapterResult?.chapter_name},levels:[payload.levelId]}

            const updatedData = await userModel.findByIdAndUpdate(
               userId, 
               {
               $push:{courseCompleted:chapterData},
               $inc:{HEP:payload.HEP,questionAttempt:10}
               },

              {new:true} 
            ).
            select("+courseCompleted");
         
             if(!updatedData) return res.status(401).json({
                  success:false,
                  message:"Something went wrong in existing level update"
               })

              const sortChapter = updatedData.courseCompleted.sort((a,b)=> b.levels.length - a.levels.length).slice(0,5).map((item)=> new mongoose.Types.ObjectId(item.chapterId))

            const newRecommendeChapter = updatedData.recommendedChapter;
            newRecommendeChapter.splice(0, sortChapter.length, ...sortChapter);
            

             const userUpdateData = await userModel.findByIdAndUpdate(
                     userId, 
                     {
                      $set:{
                     recommendedChapter:newRecommendeChapter
                      }
                     }, 

                     {new:true})
                     
            res.status(200).json({
               action:"LEVEL-COMPLETED",
               success:true,
               message:"New chapter is created",
               result: { 
                  HEP:updatedData.HEP,
                  questionAttempt:updatedData.questionAttempt
               } 
            })
          }
         break;

        default:
      res.status(401).json({
         success:false,
         message:"Unknown event Update case"
      })

 }
}
catch(err){
   console.log(err)
res.status(501).json({
   success:false,
   message:"Server Error: please try again later"
})

}

}

// REVENUECAT PAYMENT

export const revenueCatPayment = async(req,res)=>{
try{
 const {event} = req.body;

  const userId = event.app_user_id;
  const eventType  = event.type;
  const premium_expires_at = new Date(event.expiration_at_ms);

 switch(eventType){
    case "INITIAL_PURCHASE":
   case "RENEWAL":
   await userModel.findByIdAndUpdate(userId, {$set:{isPremium:true, premium_expires_at: premium_expires_at}});
 break;

  case "CANCELLATION":
    if(event.cancel_reason === "CUSTOMER_SUPPPORT"){
  await userModel.findByIdAndUpdate(userId, {$set:{isPremium:false}});
    } 

  case "EXPIRATION":
    await userModel.findByIdAndUpdate(userId, {$set:{isPremium:false}});
    break;

     default:
       console.log("unhandle event type");
 }

   return res.status(200).json({success:true})
}


 catch(err){

   res.status(500).json({
        success:false,
        message:"Server Error. please try again later"
      })
 }


}

// USER PROFILE UPDATE

export const userProfile = async(req,res)=>{
   try{
   const userId = req.userId;
   const payload = req.body.payload

   if(!payload) return res.status(401).json({
      success:false,
      message:" Payload is required"
   });

   const userUpdate = await userModel.findByIdAndUpdate(
      userId,
       {
         $set:payload
      },
   
   {
      new:true,
      runValidators:true
   }

   ).
   select({
      _id:1,
      first_name:1,
      last_name:1,
      avatar:1,
      userPreference:1
   }).
   lean();

   if(userUpdate) res.status(200).json({
      success:true,
      message:"Saved successfully!",
      result:userUpdate
   });

}
catch(err){
 res.status(500).json({
   success:false,
    message:"Server Error please try again later"
   })

}



}
// USER PASSWORD UPDATE
export const userPassword = async(req,res)=>{
   
   try{
 
const {currentPassword, newPassword}  = req.body;
const userId =  req.userId;

 if(!currentPassword || !newPassword) return res.status(401).json({
   success:false,
   message:"currentPassowrd and newPassword is required"
})
 
 const hashPassword = await bcrypt.hash(newPassword,  10);
 
 const  user = await userModel.findById(userId).select("+password")
 const isMatch  = await bcrypt.compare(currentPassword, user.password); 

  if(!isMatch) return res.status(401).json({
   success:false,
   message:"current password is invalid"
  });
 
    const passwordUpdate  = await userModel.findByIdAndUpdate(
      userId, 
      {
          $set:{'password':hashPassword }
      }, 
      {new:true}
   );

     res.status(200).json({
      success:true,
      message:"Password update successfully"
   })
   
   }
   catch(err){
      res.status(500).json({
         success:false,
         message:"Server Error please try again later"
      })
   }

}



export const  deleteUser = async(req,res)=>{
  try{
   const userId = req.body.userId;

   if(!userId) return res.status(404).json({
      success:false,
      message:"userId is required"
      })

   const deleteUserData = await userModel.deleteOne({_id:userId})
        
       if(deleteUserData) return res.status(200).json({
         success:200,
         message:"userId delete successfully"
      });

  }
  catch(err){
   res.status(500).json({
      success:false,
      message:"Server Error please try again later"
   })
  } 
}




