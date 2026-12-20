import express from "express"
const noteRouter  = express.Router();
import { getNotes } from "../../controller/notes.controller.js"

noteRouter.get("/", getNotes);

export default noteRouter;