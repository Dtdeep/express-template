import { Strategy as JwtStrategy } from "passport-jwt";
import { ExtractJwt } from "passport-jwt";
import path from "path";
import fs from "fs";

const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
  algorithms: ["RS256"],
};

const strategy = new JwtStrategy(opts, async (payload, done) => {
  console.log(payload.sub);
});

export default (passport) => {
  passport.use(strategy);
};
