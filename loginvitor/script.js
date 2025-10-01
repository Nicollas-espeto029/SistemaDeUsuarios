async function Login(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  try {
    const resposta = await fetch("172.30.0.245:5000/login", {
      method: "POST",
      headers: { "content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });

    if (resposta.status == 200) {
      window.alert("Usuario logado");
    } else {
      window.alert("Usuario ou senha invalidos");
    }
  } catch (err) {
    if (err) {
      window.alert("Erro no login");
    }
  }
}
