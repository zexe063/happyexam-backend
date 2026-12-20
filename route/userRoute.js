import express from "express";
const userRouter = express.Router();
import {loginLimiter, signupLimiter, changePasswordLimiter}  from "../middleware/rate.middleware.js";
import { getUser, verifyUser, createUser, progressEvent, revenueCatPayment, userProfile, userPassword, deleteUser}  from '../controller/user.controller.js';


 userRouter.get("/verify", verifyUser);
 userRouter.post("/login", loginLimiter, getUser)
 userRouter.post("/signup", signupLimiter, createUser)
 userRouter.put('/progress/event', progressEvent)
 userRouter.post("/revenuecat-webhook", revenueCatPayment)
 userRouter.put("/profile", userProfile)
 userRouter.put("/password", changePasswordLimiter, userPassword)
 userRouter.delete("/delete", deleteUser);


 export default userRouter;