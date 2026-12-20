import express from "express";
const mindMapsRouter  = express.Router();
import {getMindmaps} from "../controller/mindMaps.controller.js";

mindMapsRouter.get("/", getMindmaps);
export default mindMapsRouter;