const loginForm = document.getElementById("form-login");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = {
    email: document.getElementById("email").value.trim().toLowerCase(),
    senha: document.getElementById("senha").value.trim(),
  };

  if (!formData.email || !formData.senha) {
    alert("Por favor, preencha todos os campos obrigatórios.");
    return;
  }

  try {
    const resultado = await fetch("http://localhost:8080/auth/login", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (resultado.ok) {
      alert("Login realizado com sucesso!");
      // window.location.href = "index.html";
    } else {
      const errorData = await resultado.json();
      alert(`Erro ao fazer login: ${errorData.message}`);
    }
  } catch (error) {
    console.error("Erro ao enviar os dados:", error);
    alert("Ocorreu um erro ao enviar os dados. Por favor, tente novamente.");
  }
});
