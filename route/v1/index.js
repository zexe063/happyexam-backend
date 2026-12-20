import express from "express";
const v1Router = express.Router();

import classRouter from "./class.route.js";
import subjectRouter from "./subject.route.js";
import chapterRouter from "./chapter.route.js";
import levelRouter from "./level.route.js";
import questionRouter from "./question.route.js";
import reportQuestionRouter from "./reportQuestion.route.js";
import courseRouter from "./course.route.js";
import userRouter from "./user.route.js";
import noteRouter from "./notes.route.js";
import mindmapsRouter from "./mindmaps.route.js";


v1Router.use('/user', userRouter)
v1Router.use("/class", classRouter);
v1Router.use("/subject", subjectRouter);
v1Router.use("/course", courseRouter);
v1Router.use("/chapter", chapterRouter);
v1Router.use("/level", levelRouter);
v1Router.use("/question", questionRouter);
v1Router.use("/reportquestion", reportQuestionRouter);
v1Router.use("/notes", noteRouter);
v1Router.use("/mindmaps", mindmapsRouter)


export default v1Router;