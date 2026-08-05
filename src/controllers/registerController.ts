import type { Request, Response } from "express";
import prisma from "../libs/prisma.js";
import bcrypt from "bcrypt";
import { generateToken } from "../config/passport.js";
import { sendToken } from "./emailController.js";

export const register = async (req: Request, res: Response) => {
  try {
    if (req.body.email && req.body.password) {
      let { name, email, position, wage, password } = req.body;

      email = email.toLowerCase();
      name = name.toLowerCase();
      position = position.toLowerCase();

      const hasUser = await prisma.user.findUnique({ where: { email } });
      if (!hasUser) {
        const hash = await bcrypt.hash(password, 5);
        const newUser = await prisma.user.create({
          data: { name, email, position, wage, password: hash },
        });
        const token = generateToken({ id: newUser.id });
        await prisma.user.update({
          where: { id: newUser.id },
          data: { token },
        });
        await sendToken(newUser.email, token, newUser.name);
        res.status(200).json({ success: "Usuário criado com sucesso" });
      } else {
        res.json({ Error: "Usuário já existe no banco de dados..." });
      }
    } else {
      res.json({
        Error: "Preencha email e senha para registrar um novo usuário...",
      });
    }
  } catch {
    return res.status(500).json({ error: "Erro no servidor." });
  }
};
