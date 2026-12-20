import express from "express"
const subjectRouter = express.Router();
import {getSubject,createSubject} from "../../controller/subject.controller.js";

subjectRouter.get("/:class_name", getSubject);
subjectRouter.post("/:class_name", createSubject);

export default subjectRouter;