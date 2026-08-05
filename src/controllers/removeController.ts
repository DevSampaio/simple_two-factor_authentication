import type { Request, Response } from "express";
import prisma from "../libs/prisma.js";
import bcrypt from "bcrypt";

export const removeUser = async (req: Request, res: Response) => {
  try {
    if ((req.body.email, req.body.password, req.body.id)) {
      let { email, password, id } = req.body;

      email = email.toLowerCase();

      const user = await prisma.user.findFirst();

      if (user && user.position === "manager") {
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
          const searchId = await prisma.user.findFirst({ where: { id } });
          if (searchId) {
            const deleteUser = await prisma.user.delete({ where: { id } });
            res.status(200).json({ success: `usuário ${searchId.name} deletado com sucesso`});
          } else {
            return res.status(400).json({ error: "Id não encontrado!" });
          }
        } else {
          return res.status(400).json({ error: "Senha incorreta." });
        }
      } else {
        return res.status(400).json({
          error:
            "Usuário não encontrado, Lembra-se apenas o manager pode apagar um usuário!",
        });
      }
    } else {
      return res
        .status(400)
        .json({ error: "Preencha todas informações necessarias." });
    }
  } catch {
    return res.status(500).json({ error: "Erro no servidor!" });
  }
};
