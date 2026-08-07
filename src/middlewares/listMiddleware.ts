import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const ListMiddleware = (req:Request,res:Response,next:NextFunction) => {
    const authHeader = req.headers.authorization;

    if(!authHeader){
      return res.status(400).json({error: "token não informado."});
    }

    let [, token] = authHeader.split(" ");
    token = token as string;

  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    (req as any).user = decoded;
    next();
  }catch{
    return res.status(401).json({error: "Token inválido ou expirado"});
  }
}