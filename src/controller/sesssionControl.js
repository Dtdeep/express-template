import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import * as userQuery from "../models/usersQuery.js";

export const postLogin = async (req, res) => {
  const { email, password } = req.body;
  console.log(email, password);
};

export const postSignUp = async (req, res) => {
  const { email, password } = req.body;
  const phashword = await bcrypt.hash(password, 10);
  const newUser = await userQuery.createUser(email, phashword);
  console.log("Created User", newUser);
  res.status(200).json({ success: true, message: `Created User ${email}` });
};
