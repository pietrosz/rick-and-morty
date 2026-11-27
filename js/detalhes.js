const API = "https://rickandmortyapi.com/api/character";

const detalhes = document.getElementById("detalhes");
const mensagem = document.getElementById("mensagem");
const voltar = document.getElementById("voltar");

// pega o id do personagem e a pagina da lista pela url
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const pagina = params.get("pagina");

// faz o "voltar" ir para a mesma pagina
if (pagina) {
  voltar.href = `index.html?pagina=${pagina}`;
}

async function carregarPersonagem() {
  if (!id || isNaN(id) || id < 1) {
    mostrarErro("Personagem inválido. Volte para a lista e escolha um personagem.");
    return;
  }

  mensagem.textContent = "Carregando personagem...";

  try {
    const resposta = await fetch(`${API}/${id}`);

    if (resposta.status === 404) {
      mostrarErro("Personagem não encontrado.");
      return;
    }

    if (!resposta.ok) {
      throw new Error("Erro na requisição: " + resposta.status);
    }

    const personagem = await resposta.json();

    mostrarPersonagem(personagem);
    mensagem.textContent = "";
  } catch (erro) {
    console.log(erro);
    mostrarErro("Não foi possível carregar o personagem. Verifique sua internet ou tente de novo mais tarde.");
  }
}

function mostrarPersonagem(personagem) {
  document.title = `${personagem.name} - Rick and Morty`;

  // nem todo personagem tem tipo, so mostra apenas o que tem
  let tipo = "";
  if (personagem.type !== "") {
    tipo = `<p><strong>Tipo:</strong> ${personagem.type}</p>`;
  }

  detalhes.innerHTML = `
    <img src="${personagem.image}" alt="${personagem.name}">
    <div class="info">
      <h2>${personagem.name}</h2>
      <p><strong>Status:</strong> <span class="bolinha ${personagem.status.toLowerCase()}"></span>${traduzir(personagem.status)}</p>
      <p><strong>Espécie:</strong> ${traduzir(personagem.species)}</p>
      ${tipo}
      <p><strong>Gênero:</strong> ${traduzir(personagem.gender)}</p>
      <p><strong>Origem:</strong> ${traduzir(personagem.origin.name)}</p>
      <p><strong>Última localização:</strong> ${traduzir(personagem.location.name)}</p>
      <p><strong>Episódios:</strong> ${personagem.episode.length}</p>
    </div>
  `;
}

function mostrarErro(texto) {
  mensagem.textContent = texto;
  mensagem.classList.add("erro");
}

carregarPersonagem();
