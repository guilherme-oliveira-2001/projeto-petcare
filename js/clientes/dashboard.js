import { apiGet } from "./api.js";

// Função principal para listar pets do cliente
async function listarPets() {
  try {
    const pets = await apiGet("/pets/meus");

    const lista = document.getElementById("listaPets");
    lista.innerHTML = ""; // limpa antes de renderizar

    pets.forEach(pet => {
      const li = document.createElement("li");
      li.textContent = `Pet: ${pet.nome}, Raça: ${pet.raca}`;
      lista.appendChild(li);
    });
  } catch (erro) {
    console.error("Erro ao listar pets:", erro);
    alert("Não foi possível carregar os pets.");
  }
}

// Executa ao carregar a página
document.addEventListener("DOMContentLoaded", listarPets);