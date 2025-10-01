const jwt = require("jsonwebtoken");

function autenticarToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

  if (!token) {
    return res
      .status(401)
      .json({ erro: "😢 Falha na autenticação do usuário 😢" });
  }

  jwt.verify(token, "meu_segredo_super_secreto", (erro, usuario) => {
    if (erro) {
      return res.status(403).json({ erro: "Token inválido" });
    }

    req.usuario = usuario;
    next();
  });
}

module.exports = autenticarToken;
