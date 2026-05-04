📌 Projeto Node.js - Autenticação com Token por Email

Este projeto é uma API desenvolvida em Node.js com funcionalidades de cadastro, login e autenticação utilizando envio de token por e-mail.

🚀 Funcionalidades
Cadastro de usuário
Login com:
Email
Senha
Token enviado por e-mail
Listagem de usuários
Consulta de usuário
Exclusão de usuário
🔐 Autenticação

O sistema utiliza uma camada adicional de segurança:

Após o cadastro, um token é enviado para o e-mail do usuário
Para realizar login, é necessário:
Email
Senha
Token recebido
⚙️ Configuração do Ambiente

Crie um arquivo .env na raiz do projeto com as seguintes variáveis:

PORT=3000
DATABASE_URL=""

# Mailtrap (para envio de emails em ambiente de testes)
USER=""
PASS=""

💡 Utilize o Mailtrap para capturar os e-mails enviados pela aplicação.

📧 Mailtrap
Acesse o site: https://mailtrap.io
Crie uma conta gratuita
Copie suas credenciais SMTP
Cole no .env nos campos:
USER
PASS
📦 Instalação

Clone o repositório e instale as dependências:

npm install
▶️ Executando o projeto
npm run dev

ou

npm start
🛠️ Tecnologias utilizadas
Node.js
Express
Prisma
JWT (JSON Web Token)
Bcrypt
Mailtrap (SMTP)

📌 Observações
Certifique-se de que o banco de dados esteja configurado corretamente em DATABASE_URL
O envio de e-mails funciona apenas se o Mailtrap estiver configurado corretamente
Este projeto é voltado para estudos de autenticação e segurança