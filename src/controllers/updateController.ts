import type { Request, Response } from "express";
import prisma from "../libs/prisma.js";
import bcrypt from 'bcrypt';

export const updateController = async (req:Request, res:Response) => {
  try{
    if(req.body.email, req.body.password, req.body.id){
      let {email, password, id, which} = req.body;

      email = email.toLowerCase();

      const user = await prisma.user.findUnique({where: {email}});
    
      if(user && user.position === 'manager'){
          const isMatch = await bcrypt.compare(password, user.password);
        if(isMatch){
          const confirmId = await prisma.user.findFirst({where: {id}});
          if(confirmId){
            const userUpdate = await prisma.user.update({where: {id}, data: {name: which}}); 
            return res.status(200).json({success: "Usuário atualizado com sucesso"});
          }else{
            return res.status(400).json({error: "Confira se o id esta correto"});
          }
        }else{
          return res.status(400).json({error: "Senha incorreta"});
        }

      }else{
        return res.status(400).json({error: "usuário não encontrado!"});
      }

    }else{
      return res.status(400).json({error: "dados inconsistentes, revise os dados."});
    }
  }catch{
    return res.json(500).json({error: "Erro no servidor"});
  }
}