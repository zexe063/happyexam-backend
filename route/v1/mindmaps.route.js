import express from "express";
const mindmapsRouter  = express.Router();
import { getMindmaps } from "../../controller/mindmaps.controller.js";

mindmapsRouter.get("/", getMindmaps);

export default mindmapsRouter;