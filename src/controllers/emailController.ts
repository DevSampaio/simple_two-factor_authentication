import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config()

export const transport = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: process.env.USER,
    pass: process.env.PASS
  }
});

export const sendToken = async (to: string, token: string, name: string) => {
  await transport.sendMail({
    from: '"Meu App" <no-reply@meuapp.com>',
    to,
    subject: 'Seu token de acesso',
    html: `
      <h2>Olá, ${name}!</h2>
      <p>Seu token de acesso é:</p>
      <code style="font-size:16px; padding:8px; background:#f4f4f4; display:block">
        ${token}
      </code>
      <p>Use este token no header ou body para fazer login.</p>
    `
  })
}