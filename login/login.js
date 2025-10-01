const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (!email || !senha) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    const response = await fetch("http://localhost:7000/usuarios/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha })
    });

    const data = await response.json();

    if (response.ok) {
      alert("✅ Login realizado com sucesso!");
      console.log("Token JWT:", data.token);

      // salva token no navegador
      localStorage.setItem("token", data.token);

      // redireciona pra outra página do sistema
      window.location.href = "home.html";
    } else {
      alert("❌ " + (data.erro || data.msg));
    }
  } catch (error) {
    console.error(error);
    alert("Erro ao conectar com servidor!");
  }
});
