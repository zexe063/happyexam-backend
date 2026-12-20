import express from "express"
const reportQuestionRouter = express.Router();
import {getReportQuestion , createReportQuestion} from "../../controller/reportQuestion.controller.js";

reportQuestionRouter.get("/", getReportQuestion)
reportQuestionRouter.post("/", createReportQuestion);

export default reportQuestionRouter;