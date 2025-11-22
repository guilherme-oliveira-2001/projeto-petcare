import { apiPost } from "../api.js";

// Função principal para login de funcionário
async function loginFuncionario() {
  const form = document.getElementById("formLoginFuncionario");
  const formData = new FormData(form);

  const credenciais = {
    email: formData.get("email"),
    senha: formData.get("senha")
  };

  try {
    const resposta = await apiPost("/funcionarios/login", credenciais);

    // Armazena dados da sessão no localStorage
    localStorage.setItem("userId", resposta.id);
    localStorage.setItem("userTipo", resposta.cargo.toLowerCase()); // ex: "veterinario", "administrador"

    alert("Login realizado com sucesso!");
    console.log("Resposta da API:", resposta);

    // Redireciona para o dashboard do funcionário
    window.location.href = "./dashboard.html";
  } catch (erro) {
    console.error("Erro no login:", erro);
    alert("Email ou senha inválidos. Tente novamente.");
  }
}

// Ativa o envio quando o formulário for submetido
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formLoginFuncionario");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      loginFuncionario();
    });
  }
});