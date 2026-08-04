const authService = require("../services/authService");
const asyncHandler = require("../middlewares/asyncHandler");

const login = asyncHandler(async (req, res) => {
  const { email, senha } = req.body;

  const tokens = await authService.login(email, senha);

  res.cookie("refreshToken", tokens.refreshToken, {
    httpOnly: true,
    secure: false, // Defina como true se estiver usando HTTPS
    sameSite: "lax", // Ajuste conforme necessário
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 dias em milissegundos
  });

  res.json({
    accessToken: tokens.accesstoken,
  });
});

const refreshToken = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({ message: "Refresh token não fornecido" });
  }

  const tokens = await authService.novoAccessToken(refreshToken);;
  res.cookie(
    "refreshToken",

    tokens.novoRefreshToken,

    {
      httpOnly: true,
      secure: false, // Defina como true se estiver usando HTTPS
      sameSite: "lax", // Ajuste conforme necessário
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 dias em milissegundos
    },
  );

  res.json({
    accessToken: tokens.accessToken,
  });
});

const logout = asyncHandler(async (req, res) => {

  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({ message: "Refresh token não fornecido" });
  }

  await authService.logout(refreshToken);

  res.clearCookie("refreshToken");

  res.status(204).json({ message: "Logout realizado com sucesso" });
});

module.exports = {
  login,
  refreshToken,
  logout,
};
