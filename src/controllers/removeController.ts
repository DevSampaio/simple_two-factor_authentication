import type { Request, Response } from "express";
import prisma from "../libs/prisma.js";
import bcrypt from "bcrypt";

export const removeUser = async (req: Request, res: Response) => {
  if (req.body.email && req.body.password && req.body.id) {
    let { email, password, id } = req.body;
    email = email.toLowerCase();
    const user = await prisma.user.findUnique({ where: { email } });
    const who = await prisma.user.findUnique({ where: { id } });
    if (user && user.position === "manager" && who) {
      const isMath = await bcrypt.compare(password, user.password);
      if (isMath) {
        const remove = await prisma.user.delete({ where: { id } });
        res.status(201).json({ success: "Usuário excluído com sucesso!" });
      } else {
        res.status(400).json({ error: "Senha incorreta" });
      }
    } else {
      res
        .status(400)
        .json({
          error:
            "Usuario não existe ou incorreto, lembra-se apenas manager pode acessar esse menu!",
        });
    }
  }
};