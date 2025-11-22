import { apiPost } from "../api.js";

// Função principal para registrar consulta
async function criarConsulta() {
  const form = document.getElementById("formConsulta");
  const formData = new FormData(form);

  const novaConsulta = {
    id_agendamento: parseInt(formData.get("id_agendamento")),
    diagnostico: formData.get("diagnostico"),
    medicacao: formData.get("medicacao") || null,
    peso_pet: parseFloat(formData.get("peso_pet"))
  };

  try {
    const resposta = await apiPost("/consulta/criar", novaConsulta);
    alert("Consulta registrada com sucesso!");
    console.log("Resposta da API:", resposta);
    form.reset(); // limpa o formulário após sucesso
  } catch (erro) {
    console.error("Erro ao registrar consulta:", erro);
    alert("Erro ao registrar consulta. Verifique os dados e tente novamente.");
  }
}

// Ativa o envio quando o formulário for submetido
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formConsulta");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      criarConsulta();
    });
  }
});