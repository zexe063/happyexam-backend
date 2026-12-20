
import express from "express"
const classRouter = express.Router();
import {getClass, createClass} from "../../controller/class.controller.js";

classRouter.get("/",getClass);
classRouter.post("/",createClass);

export default classRouter;