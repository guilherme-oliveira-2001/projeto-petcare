import { apiGet } from "../api.js";

// Função principal para buscar histórico
async function buscarHistoricoAgendamentos() {
  const form = document.getElementById("formHistorico");
  const formData = new FormData(form);

  const idPet = formData.get("id_pet"); // valor escolhido pelo usuário

  try {
    const resposta = await apiGet(`/agendamentos/historico${idPet ? `?idPet=${idPet}` : ""}`);
    
    // Exibir os resultados dinamicamente
    const lista = document.getElementById("listaHistorico");
    lista.innerHTML = ""; // limpa antes de renderizar

    resposta.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `Serviço: ${item.servico}, Data: ${item.data_hora}`;
      lista.appendChild(li);
    });
  } catch (erro) {
    console.error("Erro ao buscar histórico:", erro);
    alert("Não foi possível carregar o histórico de agendamentos.");
  }
}

// Ativa o envio quando o formulário for submetido
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formHistorico");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      buscarHistoricoAgendamentos();
    });
  }
});