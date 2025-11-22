import { apiGet } from "../api.js";

// Função principal para listar agendamentos com filtros
async function listarAgendamentos() {
  const form = document.getElementById("formAgendamentos");
  const formData = new FormData(form);

  const data = formData.get("data");
  const idProfissional = formData.get("id_profissional");
  const cpfCliente = formData.get("cpf_cliente");
  const status = formData.get("status");

  // Monta a query string dinamicamente
  const params = new URLSearchParams();
  if (data) params.append("data", data);
  if (idProfissional) params.append("idProfissional", idProfissional);
  if (cpfCliente) params.append("cpfCliente", cpfCliente);
  if (status) params.append("status", status);

  try {
    const resposta = await apiGet(`/agendamentos?${params.toString()}`);

    // Renderiza os resultados na tela
    const lista = document.getElementById("listaAgendamentos");
    lista.innerHTML = ""; // limpa antes de renderizar

    resposta.forEach(ag => {
      const li = document.createElement("li");
      li.textContent = `Cliente: ${ag.cliente}, Serviço: ${ag.servico}, Status: ${ag.status}`;
      lista.appendChild(li);
    });
  } catch (erro) {
    console.error("Erro ao listar agendamentos:", erro);
    alert("Não foi possível carregar os agendamentos.");
  }
}

// Ativa o envio quando o formulário for submetido
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formAgendamentos");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      listarAgendamentos();
    });
  }
});