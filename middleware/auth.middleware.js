import jwt from "jsonwebtoken"

export const isAuthenticated = (req,res, next)=>{
    try{
        
        const userId  = jwt.verify(req.cookies?.userId, process.env.SECRET_KEY).userId;
          if(!userId) res.status(404).json({success:false, message:"userId is not Valid"});
        req.userId = userId;
          next()
    }
     catch(err){
    if(err.name === "JsonWebTokenError") return res.status(401).json({
        success:false,
         code:"TOKEN_FAILED",
         message:"Active user required. Please login again"
        }
    )}
} 
