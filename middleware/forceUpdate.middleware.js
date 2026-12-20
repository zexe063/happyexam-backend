export const forceUpdate = (req,res)=>{
  res.status(426).json({sucess:false, message:"Please update the app to continue."}) 
}