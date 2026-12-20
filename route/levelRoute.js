
import express from "express"
const  levelRouter = express.Router();
import {getLevel, createLevel} from "../controller/level.controller.js";

levelRouter.get("/:class_name/:subject_name/:chapter_number", getLevel)
  levelRouter.post("/:class_name/:subject_name/:chapter_number", createLevel)


  export default levelRouter;