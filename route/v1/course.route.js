

import express from "express"
const courseRouter = express.Router();
import {getCourse} from "../../controller/course.controller.js"

courseRouter.get("/:classId", getCourse);
export default courseRouter;