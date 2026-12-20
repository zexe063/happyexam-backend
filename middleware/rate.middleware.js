import rateLimit from 'express-rate-limit'

 export const loginLimiter =  rateLimit({
    windowMs: 1 * 60 * 1000,
    max:5,
    message:{success: false,message:'Too many attempts, please try again after 1 minutes'}
})

 export const signupLimiter =  rateLimit({
    windowMs: 1 * 60 * 1000,
    max:3,
    message:{success: false,message:'Too many attempts, please try again after 1 minutes'}
})



export const changePasswordLimiter =rateLimit({
    windowMs:1*60*1000,
    max:3,
    message:{success:false, message:"Too many attempts, please try again after 1 minutes"}
})




