import { Router } from "express";
import * as controller from "../controller/sesssionControl.js";
const session = Router();

session.post("/login", controller.postLogin);

export default session;
