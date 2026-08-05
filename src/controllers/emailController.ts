import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export const transport = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: process.env.USER,
    pass: process.env.PASS,
  },
});

export const sendToken = async (to: string, token: string, name: string) => {
  await transport.sendMail({
    from: '"Meu App" <no-reply@meuapp.com>',
    to,
    subject: "Seu token de acesso",
    html: `
    <!DOCTYPE html>
<html lang="pt-BR">
  <body
    style="
      margin: 0;
      padding: 20px;
      background: #f5f5f5;
      font-family: Arial, Helvetica, sans-serif;
    "
  >
    <table
      role="presentation"
      width="100%"
      cellpadding="0"
      cellspacing="0"
      style="max-width: 600px; margin: 0 auto;"
    >
      <tr>
        <td
          style="
            background: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          "
        >
          <div
            style="
              background: #2563eb;
              padding: 24px;
              text-align: center;
              color: #ffffff;
            "
          >
            <h1 style="margin: 0; font-size: 24px;">
              Confirmação de Login
            </h1>
          </div>

          <div style="padding: 32px;">
            <h2 style="margin-top: 0; color: #222;">
              Olá, ${name}! 👋
            </h2>

            <p
              style="
                color: #555;
                font-size: 16px;
                line-height: 1.6;
              "
            >
              Recebemos uma solicitação de login em sua conta.
              Utilize o token abaixo para concluir a autenticação.
            </p>

            <div
              style="
                margin: 28px 0;
                padding: 18px;
                background: #f4f7ff;
                border: 2px dashed #2563eb;
                border-radius: 10px;
                text-align: center;
              "
            >
              <code
                style="
                  display: block;
                  font-size: 22px;
                  font-weight: bold;
                  color: #2563eb;
                  font-family: Consolas, monospace;
                  letter-spacing: 2px;
                  white-space: normal;
                  word-break: break-word;
                  overflow-wrap: anywhere;
                  line-height: 1.5;
                "
              >
                ${token}
              </code>
            </div>

            <p
              style="
                color: #555;
                font-size: 15px;
                line-height: 1.6;
              "
            >
              Utilize este token no <strong>header</strong> ou no
              <strong>body</strong> da requisição para concluir o login.
            </p>

            <hr
              style="
                border: none;
                border-top: 1px solid #e5e7eb;
                margin: 32px 0;
              "
            />

            <p
              style="
                font-size: 13px;
                color: #777;
                line-height: 1.5;
                margin: 0;
              "
            >
              Se você não solicitou este acesso, ignore este e-mail.
            </p>
          </div>

          <div
            style="
              background: #f9fafb;
              padding: 16px;
              text-align: center;
              color: #777;
              font-size: 13px;
            "
          >
            © 2026 Sua Aplicação. Todos os direitos reservados.
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>
    `,
  });
};
