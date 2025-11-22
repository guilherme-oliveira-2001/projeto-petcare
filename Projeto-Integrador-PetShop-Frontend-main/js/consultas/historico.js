import { apiGet } from "../api.js";

// Função principal para buscar histórico de consultas
async function buscarHistoricoConsultas() {
  const form = document.getElementById("formHistorico");
  const formData = new FormData(form);

  const idPet = formData.get("id_pet"); // opcional

  try {
    const resposta = await apiGet(`/consulta/historico${idPet ? `?idPet=${idPet}` : ""}`);

    // Renderiza os resultados na tela
    const lista = document.getElementById("listaConsultas");
    lista.innerHTML = ""; // limpa antes de renderizar

    resposta.forEach(c => {
      const li = document.createElement("li");
      li.textContent = `Diagnóstico: ${c.diagnostico}, Peso: ${c.peso_pet} kg`;
      lista.appendChild(li);
    });
  } catch (erro) {
    console.error("Erro ao buscar histórico:", erro);
    alert("Não foi possível carregar o histórico de consultas.");
  }
}

// Ativa o envio quando o formulário for submetido
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formHistorico");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      buscarHistoricoConsultas();
    });
  }
});