import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import * as userQuery from "../models/usersQuery.js";
import * as utils from "../lib/utils.js";

export const postLogin = async (req, res) => {
  const { email, password } = req.body;
  const user = await userQuery.findUserByEmail(email);
  if (!user) {
    res.status(401).json({ success: false, message: "could not find user" });
  }
  const isValid = await bcrypt.compare(password, user.phashword);
  if (isValid) {
    const tokenObject = utils.issueJWT(user);
    res.status(200).json({
      success: true,
      user: user,
      token: tokenObject.token,
      expiresIn: tokenObject.expires,
    });
  } else {
    res.status(401).json({
      success: false,
      msg: "You entered the wrong username or password",
    });
  }
  console.log(email, password);
};

export const postSignUp = async (req, res) => {
  const { email, password } = req.body;
  const phashword = await bcrypt.hash(password, 10);
  const newUser = await userQuery.createUser(email, phashword);
  console.log("Created User", newUser);
  const jwtToken = utils.issueJWT(newUser);
  res.status(200).json({
    success: true,
    user: newUser,
    token: jwtToken.token,
    expiresIn: jwtToken.expires,
  });
};

export const getProtected = (req, res) => {
  res.status(200).json({ success: true, message: "You are authorized" });
};
