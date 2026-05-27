import type { Request, Response } from "express";
import prisma from "../libs/prisma.js";
import bcrypt from "bcrypt";
import { generateToken } from "../config/passport.js";
import { sendToken } from "./emailController.js";

export const register = async (req: Request, res: Response) => {
  if (req.body.email && req.body.password) {
    let { name, email, position, wage, password } = req.body;
    email = email.toLowerCase();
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
};

export const login = async (req: Request, res: Response) => {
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
};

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

export const list = async (req: Request, res: Response) => {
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
    res.status(400).json({ Error: "Informações incompletas ou incorretas..." });
  }
};
