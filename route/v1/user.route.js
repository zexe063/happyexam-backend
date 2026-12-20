import express from "express";
const userRouter = express.Router();
import {loginLimiter, signupLimiter, changePasswordLimiter}  from "../../middleware/rate.middleware.js";
import { getUser, verifyUser, createUser, progressEvent, revenueCatPayment, userProfile, userPassword, deleteUser}  from '../../controller/user.controller.js';
import { isAuthenticated } from "../../middleware/auth.middleware.js";


 userRouter.get("/verify", isAuthenticated, verifyUser);
 userRouter.post("/login", loginLimiter, getUser)
 userRouter.post("/signup", signupLimiter, createUser)
 userRouter.put('/progress/event', isAuthenticated, progressEvent)
 userRouter.post("/revenuecat-webhook", revenueCatPayment)
 userRouter.put("/profile", isAuthenticated,userProfile)
 userRouter.put("/password", isAuthenticated, changePasswordLimiter, userPassword)
 userRouter.delete("/delete", deleteUser);


 export default userRouter;