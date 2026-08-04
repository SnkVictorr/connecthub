const { z } = require("zod");

const criarUsuarioSchema = z.object({
 nome: z.string().min(3, "nome é muito curto").max(50, "nome é muito longo"),
 email: z.string().email("email inválido"),
 senha: z.string().min(6, "senha é muito curta").max(20, "senha é muito longa"),
});


const buscarPorIdSchema = z.object({
  // O coerce converte "10" para 10.
  id: z.coerce.number(),
});

const buscarPorEmailSchema = z.object({
  email: z.string().email("email inválido"),
});

module.exports = {
  criarUsuarioSchema,
  buscarPorIdSchema,
  buscarPorEmailSchema
};