import express from "express";
const mindMapsRouter  = express.Router();
import { getMindmaps } from "../../controller/mindmaps.controller.js";

mindMapsRouter.get("/", getMindmaps);

export default mindMapsRouter;