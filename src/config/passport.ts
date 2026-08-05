import passport from "passport";
import dotenv from 'dotenv';
import { ExtractJwt, Strategy as JWTStrategy } from "passport-jwt";
import prisma from "../libs/prisma.js";
import jwt from "jsonwebtoken";

dotenv.config();

const notAuthorized = {status: 401, message: 'Sem autorização'};

const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET as string
}

passport.use(new JWTStrategy (options, async(payload,done) => {
  const user = await prisma.user.findUnique({where: {id: payload.id}});

  if(user){
    return done(null,user);
  }else{
    return done(notAuthorized, false);
  }
}));

export const generateToken = (data:object) => {
  return jwt.sign(data, process.env.JWT_SECRET as string, {expiresIn: '1h'});
};