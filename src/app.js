import express from "express";
import index from "./routes/index.js";
import path from "node:path";
import bodyParser from "body-parser";
import passport from "passport";
import configurePassport from "./config/passport.js";
const app = express();
app.use(bodyParser.json());
app.use(passport.initialize());

configurePassport(passport);
app.use("/", index.session);

app.use((error, req, res, next) => {
  if (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
      error,
    });
    console.log(error);
  }
});
app.listen(process.env.PORT, (error) => {
  if (error) {
    console.log("Your express app got into an accident");
    console.log(error);
  }
  console.log(
    `Your Express is well and running on http://localhost:${process.env.PORT}`,
  );
});
