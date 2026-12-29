import express from "express";
import index from "./routes/index.js";
import path from "node:path";
import bodyParser from "body-parser";
import passport from "passport";
import jwtStrategy from "./config/passport.js";
const app = express();
passport.use(jwtStrategy);
app.use(bodyParser.json());

app.use("/", index.session);

app.listen(process.env.PORT, (error) => {
  if (error) {
    console.log("Your express app got into an accident");
    console.log(error);
  }
  console.log("Your Express is well and running");
});
