import { apiGet } from "../api.js";

// Função principal para listar consultas
async function listarConsultas() {
  const form = document.getElementById("formConsultas");
  const formData = new FormData(form);

  const data = formData.get("data");
  const idProfissional = formData.get("id_profissional");

  // Monta a query string dinamicamente
  const params = new URLSearchParams();
  if (data) params.append("data", data);
  if (idProfissional) params.append("idProfissional", idProfissional);

  try {
    const resposta = await apiGet(`/consulta?${params.toString()}`);

    // Renderiza os resultados na tela
    const lista = document.getElementById("listaConsultas");
    lista.innerHTML = ""; // limpa antes de renderizar

    resposta.forEach(c => {
      const li = document.createElement("li");
      li.textContent = `Pet: ${c.nome_pet}, Diagnóstico: ${c.diagnostico}`;
      lista.appendChild(li);
    });
  } catch (erro) {
    console.error("Erro ao listar consultas:", erro);
    alert("Não foi possível carregar as consultas.");
  }
}

// Ativa o envio quando o formulário for submetido
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formConsultas");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      listarConsultas();
    });
  }
});