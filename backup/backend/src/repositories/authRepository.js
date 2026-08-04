const db = require("../config/database");

const salvarRefreshToken = async (usuarioId, refreshToken) => {
  await db.query(
    "INSERT INTO refresh_tokens (usuario_id, token, expira_em) VALUES (?, ?, ?)",
    [
      usuarioId,
      refreshToken,
      new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 dias
    ],
  );
};

const buscarUsuarioPorRefreshToken = async (refreshToken) => {
  const [usuario] = await db.query(
    "SELECT * FROM refresh_tokens WHERE token = ?",
    [refreshToken],
  );
  return usuario[0];
};

const deletarRefreshToken = async (refreshToken) => {
  await db.query("DELETE FROM refresh_tokens WHERE token = ?", [refreshToken]);
};

module.exports = {
  salvarRefreshToken,
  buscarUsuarioPorRefreshToken,
  deletarRefreshToken,
};
