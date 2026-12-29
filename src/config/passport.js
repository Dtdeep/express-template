import { Strategy as JwtStrategy } from "passport-jwt";
import { ExtractJwt } from "passport-jwt";
import * as userQuery from "../models/usersQuery.js";
import path from "path";
import fs from "fs";

const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
  algorithms: ["HS256"],
};

const strategy = new JwtStrategy(opts, async (payload, done) => {
  try {
    console.log(payload.sub);
    const user = await userQuery.findUserById(payload.sub);
    if (user) {
      return done(null, user);
    } else {
      return done(null, false);
    }
  } catch (e) {
    return done(e, null);
  }
});

export default (passport) => {
  passport.use(strategy);
};
