import type { Request, Response } from "express";
import prisma from "../libs/prisma.js";
import bcrypt from 'bcrypt';

export const login = async (req: Request, res: Response) => {
  try{
      if (req.body.email && req.body.password && req.body.token) {
    let { email, password, token } = req.body;
    email = email.toLowerCase();
    const user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (isMatch && user.token == token) {
        res.status(200).json({
          success: {
            name: user.name,
            email: user.email,
            position: user.position,
            wage: user.wage,
          },
        });
      } else {
        res.status(400).json({ Error: "Senha incorreta ou token inválido" });
      }
    } else {
      res.status(400).json({ Error: "Usuário não encontrado" });
    }
  } else {
    res.status(400).json({
      Error:
        "ATENÇÃO: email, senha e token são obrigatórios para a realização do login.",
    });
  }
  }catch{
    return res.status(500).json({error: "Erro no servidor."});
  }
};
