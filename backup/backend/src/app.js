// app.js
// Configura a aplicação.

const express = require("express");

// cookie-parser é um middleware que analisa os cookies da requisição e os adiciona ao objeto req.cookies. Ele é usado para ler e escrever cookies no lado do cliente.
const cookieParser = require("cookie-parser");

// Importando a rota
const usuarioRoutes = require("./routes/usuarioRoutes");

const authRoutes = require("./routes/authRoutes");

const errorMiddleware = require("./middlewares/errorMiddleware");

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware para analisar o corpo da requisição como JSON. Ele converte o corpo da requisição em um objeto JavaScript acessível através de req.body.
app.use(express.json());

app.use(cookieParser());

// Quando entrar na rota /usuarios, o usuariosRoutes vai ser usado
app.use("/usuarios", usuarioRoutes);

app.use("/auth", authRoutes);

// Middleware de erro deve ser registrado após todas as rotas e middlewares. Ele captura qualquer erro que ocorra durante o processamento das requisições e envia uma resposta de erro apropriada para o cliente.
app.use(errorMiddleware);

module.exports = app;
