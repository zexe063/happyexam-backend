
import "dotenv/config"
import express from "express"
const server =  new express()
import cookieParse from "cookie-parser";
import cors from "cors"

import databaseConnection  from "./database/db.js";
import classRouter from "./route/classRoute.js";
import subjectRouter from "./route/subjectRoute.js";
import chapterRouter from "./route/chapterRoute.js";
import levelRouter from "./route/levelRoute.js";
import questionRouter from "./route/questionRoute.js";
import reportQuestionRouter from "./route/reportQuestionRoute.js";
import courseRouter from "./route/courseRoute.js";
import userRouter from "./route/userRoute.js";
import noteRouter from "./route/noteRoute.js";
import mindmapsRouter from "./route/mindmapsRoute.js";
import { forceUpdate } from "./middleware/forceUpdate.middleware.js";
import v1Router from "./route/v1/index.js";


const corsOption = {
 origin:"https://www.happyexam.in",
 credentials:true
}




// database connection call//
databaseConnection();


server.use(express.json());
server.use(cors(corsOption))
server.use(cookieParse())
server.get("/", (req,res)=>{
    res.send("hello production happyexam")
   })



server.use('/user', forceUpdate, userRouter)
server.use("/class", forceUpdate, classRouter);
server.use("/subject", forceUpdate, subjectRouter);
server.use("/course", forceUpdate, courseRouter);
server.use("/chapter", forceUpdate, chapterRouter);
server.use("/level", forceUpdate, levelRouter);
server.use("/question", forceUpdate, questionRouter);
server.use("/reportquestion", forceUpdate, reportQuestionRouter);
server.use("/notes", forceUpdate, noteRouter);
server.use("/mindmaps", forceUpdate, mindmapsRouter);
server.use("/v1", v1Router)

 



server.listen(process.env.PORT, '0.0.0.0', (req,res)=>{
 console.log(`server is started ||${process.env.PORT} `)
})


