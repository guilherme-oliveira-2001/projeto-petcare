import { apiPost } from "../api.js";

// Função principal para cadastrar funcionário
async function cadastrarFuncionario() {
  const form = document.getElementById("formFuncionario");
  const formData = new FormData(form);

  const novoFuncionario = {
    nome: formData.get("nome"),
    email: formData.get("email"),
    senha: formData.get("senha"),
    cargo: formData.get("cargo"),
    crmv: formData.get("crmv") || null // só envia se for preenchido
  };

  try {
    const resposta = await apiPost("/funcionarios/cadastro", novoFuncionario);
    alert("Funcionário cadastrado com sucesso!");
    console.log("Resposta da API:", resposta);
    form.reset(); // limpa o formulário após sucesso
  } catch (erro) {
    console.error("Erro no cadastro:", erro);
    alert("Erro ao cadastrar funcionário. Verifique os dados e tente novamente.");
  }
}

// Ativa o envio quando o formulário for submetido
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formFuncionario");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      cadastrarFuncionario();
    });
  }
});