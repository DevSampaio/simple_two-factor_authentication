import express from 'express';
import helmet from 'helmet';
import dotenv from 'dotenv';
import router from './routers/auth.js';

dotenv.config();

const server = express();

server.use(helmet());
server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(router);

const port = process.env.PORT || 3000;

server.listen(port, () => {
  console.log("Servidor online com sucesso!")
});