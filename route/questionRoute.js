import express from "express"
const questionRouter = express.Router();
import {getQuestion, createQuestion, deleteQuestion} from "../controller/question.controller.js";


questionRouter.get("/:class_name/:subject_name/:chapter_number/:level_number",getQuestion);
questionRouter.post("/:class_name/:subject_name/:chapter_number/:level_number", createQuestion);
questionRouter.delete("/", deleteQuestion);


export default questionRouter;