
import express from "express"
const  levelRouter = express.Router();
import { isAuthenticated } from "../../middleware/auth.middleware.js";
import { getLevel, createLevel } from "../../controller/level.controller.js";

levelRouter.get("/:class_name/:subject_name/:chapter_number", isAuthenticated, getLevel);
levelRouter.post("/:class_name/:subject_name/:chapter_number", createLevel);


  export default levelRouter;