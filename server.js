const express = require("express");
const app = express();
const port = 7000;
const mysql = require("mysql2");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const autenticarToken = require("./auth"); // Importa middleware JWT

app.use(express.json());

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Norb@2025",
  database: "SistemaDeUsuarios",
});

connection.connect((err) => {
  if (err) {
    console.error("Erro ao conectar", err);
  } else {
    console.log("Conectado ao MySQL");
  }
});

/////////////////////////
// CRUD USUÁRIOS
/////////////////////////

// GET todos usuários
app.get("/usuarios", (req, res) => {
  connection.query("SELECT * FROM Usuarios", (err, results) => {
    if (err) return res.status(500).send("Erro na consulta");
    res.status(200).json(results);
  });
});

// POST criar usuário
app.post("/usuarios", async (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: "Informações inválidas" });
  }

  try {
    const hash = await bcrypt.hash(senha, 8);

    const sql = "INSERT INTO Usuarios (nome, email, senha) VALUES (?, ?, ?)";
    connection.query(sql, [nome, email, hash], (err, results) => {
      if (err) return res.status(500).send("Erro na consulta");
      res
        .status(201)
        .json({ msg: "Usuário cadastrado com sucesso", id: results.insertId });
    });
  } catch {
    res.status(500).json({ erro: "Erro no bcrypt" });
  }
});

// DELETE usuário
app.delete("/usuarios/:id", (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM Usuarios WHERE id_Usuario = ?";
  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).send("Erro na consulta");
    if (results.affectedRows === 0)
      return res.status(404).send("Usuário não encontrado");
    res.send("Usuário deletado com sucesso");
  });
});

// PUT atualizar usuário
app.put("/usuarios/:id", async (req, res) => {
  const { id } = req.params;
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: "Informações inválidas" });
  }

  try {
    const hash = await bcrypt.hash(senha, 8);
    const sql =
      "UPDATE Usuarios SET nome = ?, email = ?, senha = ? WHERE id_Usuario = ?";
    connection.query(sql, [nome, email, hash, id], (err, results) => {
      if (err) return res.status(500).send("Erro na consulta");
      if (results.affectedRows === 0)
        return res.status(404).send("Usuário não encontrado");
      res.send("Usuário atualizado com sucesso");
    });
  } catch {
    res.status(500).json({ erro: "Erro ao atualizar senha com bcrypt" });
  }
});

// LOGIN
app.post("/usuarios/login", (req, res) => {
  const { email, senha } = req.body;
  const sql = "SELECT * FROM Usuarios WHERE email = ?";

  connection.query(sql, [email], async (err, results) => {
    if (err) return res.status(500).json({ erro: "Erro na consulta" });
    if (results.length === 0)
      return res.status(404).json({ erro: "Usuário não encontrado" });

    const usuario = results[0];
    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) return res.status(401).json({ erro: "Senha incorreta" });

    const token = jwt.sign(
      { id: usuario.id_Usuario, email: usuario.email },
      "meu_segredo_super_secreto",
      { expiresIn: "1h" }
    );

    res.json({ msg: "Usuário logado com sucesso", token });
  });
});

// POST criar produto
app.post("/produtos", autenticarToken, (req, res) => {
  const { nome, preco, categoria } = req.body;
  if (!nome || !preco || !categoria) {
    return res
      .status(400)
      .json({ erro: "Informações do produto estão incorretas" });
  }

  const sql = "INSERT INTO Produtos (nome, preco, categoria) VALUES (?, ?, ?)";
  connection.query(sql, [nome, preco, categoria], (err, results) => {
    if (err) return res.status(500).json({ erro: "Erro ao cadastrar produto" });
    res
      .status(201)
      .json({ msg: "Produto cadastrado com sucesso", id: results.insertId });
  });
});

// GET todos produtos
app.get("/produtos", autenticarToken, (req, res) => {
  connection.query("SELECT * FROM Produtos", (err, results) => {
    if (err) return res.status(500).json({ erro: "Erro na consulta" });
    res.status(200).json(results);
  });
});

// PUT atualizar produto
app.put("/produtos/:id", autenticarToken, (req, res) => {
  const { id } = req.params;
  const { nome, preco, categoria } = req.body;

  if (!nome || !preco || !categoria) {
    return res
      .status(400)
      .json({ erro: "Informações do produto estão incorretas" });
  }

  const sql =
    "UPDATE Produtos SET nome = ?, preco = ?, categoria = ? WHERE id_Produto = ?";
  connection.query(sql, [nome, preco, categoria, id], (err, results) => {
    if (err) return res.status(500).json({ erro: "Erro na atualização" });
    if (results.affectedRows === 0)
      return res.status(404).json({ erro: "Produto não encontrado" });
    res.json({ msg: "Produto atualizado com sucesso" });
  });
});

// DELETE produto
app.delete("/produtos/:id", autenticarToken, (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM Produtos WHERE id_Produto = ?";
  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ erro: "Erro na consulta" });
    if (results.affectedRows === 0)
      return res.status(404).json({ erro: "Produto não encontrado" });
    res.json({ msg: "Produto deletado com sucesso" });
  });
});

app.listen(port, () => {
  console.log(`👀✔ Aplicação rodando na porta ${port} ✔👀`);
});
