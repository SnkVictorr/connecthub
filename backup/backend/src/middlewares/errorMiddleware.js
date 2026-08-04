// Middleware de erro para o Express. Ele captura qualquer erro que ocorra durante o processamento das requisições e envia uma resposta de erro apropriada para o cliente.

// Usando o err personalizado do AppError
const errorMiddleware = (err, req, res, next) => {
  console.error(err);
  const status = err.statusCode || 500;

  res
    .status(status)
    .json({ message: err.message || "Erro interno do servidor" });
};

module.exports = errorMiddleware;
