
import express from "express"
const chapterRouter =  express.Router();
import { getChapter, createChapter} from "../../controller/chapter.controller.js";


chapterRouter.get("/:class_name/:subject_name", getChapter)
chapterRouter.post("/:class_name/:subject_name",createChapter);


export default chapterRouter;