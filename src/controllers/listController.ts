import type { Request, Response } from "express";
import prisma from "../libs/prisma.js";
import bcrypt from "bcrypt";

export const list = async (req: Request, res: Response) => {
  try {
    if (req.body.email && req.body.password) {
      let { email, password } = req.body;
      email = email.toLowerCase();
      const user = await prisma.user.findUnique({ where: { email } });
      if (user && user.position == "manager") {
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
          const manyUsers = await prisma.user.findMany();
          const list = manyUsers.map((user) => {
            return {
              name: user.name,
              email: user.email,
              position: user.position,
              wage: user.wage,
            };
          });
          return res.status(200).json(list);
        } else {
          res.status(400).json({ password: "Senha incorreta" });
        }
      } else {
        res.status(400).json({
          Error:
            "Usuário não encontrado, lembra-se apenas manager pode consultar a lista!!",
        });
      }
    } else {
      res
        .status(400)
        .json({ Error: "Informações incompletas ou incorretas..." });
    }
  } catch {
    return res.status(500).json({ error: "erro no servidor" });
  }
};
