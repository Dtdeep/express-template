import { Router } from "express";
import * as controller from "../controller/sesssionControl.js";
const session = Router();
import passport from "passport";

session.post("/login", controller.postLogin);
session.post("/sign-up", controller.postSignUp);
session.get(
  "/protected",
  passport.authenticate("jwt", { session: false }),
  controller.getProtected,
);
export default session;
