import { apiPut } from "../api.js";

// Função principal para atualizar funcionário
async function atualizarFuncionario() {
  const form = document.getElementById("formFuncionario");
  const formData = new FormData(form);

  const id_profissional = formData.get("id_profissional"); // vem do formulário

  const dadosAtualizados = {
    nome: formData.get("nome"),
    email: formData.get("email"),
    cargo: formData.get("cargo"),
    crmv: formData.get("crmv") || null // só envia se for preenchido
  };

  try {
    const resposta = await apiPut(`/funcionarios/atualizar/${id_profissional}`, dadosAtualizados);
    alert("Funcionário atualizado com sucesso!");
    console.log("Resposta da API:", resposta);
    form.reset(); // limpa o formulário após sucesso
  } catch (erro) {
    console.error("Erro ao atualizar:", erro);
    alert("Erro ao atualizar funcionário. Verifique os dados e tente novamente.");
  }
}

// Ativa o envio quando o formulário for submetido
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formFuncionario");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      atualizarFuncionario();
    });
  }
});