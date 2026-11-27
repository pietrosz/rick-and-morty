const API = "https://rickandmortyapi.com/api/character";

const lista = document.getElementById("personagens");
const mensagem = document.getElementById("mensagem");
const paginacao = document.getElementById("paginacao");
const botaoAnterior = document.getElementById("anterior");
const botaoProxima = document.getElementById("proxima");
const numeroPagina = document.getElementById("numero-pagina");

// pega o numero da pagina pela url
const params = new URLSearchParams(window.location.search);
let pagina = parseInt(params.get("pagina"));

if (isNaN(pagina) || pagina < 1) {
  pagina = 1;
}

async function carregarPersonagens() {
  mensagem.textContent = "Carregando personagens...";

  try {
    const resposta = await fetch(`${API}?page=${pagina}`);

    if (resposta.status === 404) {
      mostrarErro('Essa página não existe. <a href="index.html">Voltar para a primeira página</a>');
      return;
    }

    if (!resposta.ok) {
      throw new Error("Erro na requisição: " + resposta.status);
    }

    const dados = await resposta.json();

    mostrarPersonagens(dados.results);
    atualizarPaginacao(dados.info.pages);
    mensagem.textContent = "";
  } catch (erro) {
    console.log(erro);
    mostrarErro("Não foi possível carregar os personagens. Verifique sua internet ou tente de novo mais tarde.");
  }
}

function mostrarPersonagens(personagens) {
  let html = "";

  personagens.forEach((personagem) => {
    html += `
      <a class="card" href="detalhes.html?id=${personagem.id}&pagina=${pagina}">
        <img src="${personagem.image}" alt="${personagem.name}">
        <div class="card-texto">
          <h2>${personagem.name}</h2>
          <p><span class="bolinha ${personagem.status.toLowerCase()}"></span>${traduzir(personagem.status)} - ${traduzir(personagem.species)}</p>
        </div>
      </a>
    `;
  });

  lista.innerHTML = html;
}

function atualizarPaginacao(totalPaginas) {
  numeroPagina.textContent = `Página ${pagina} de ${totalPaginas}`;
  botaoAnterior.disabled = pagina <= 1;
  botaoProxima.disabled = pagina >= totalPaginas;
  paginacao.style.display = "flex";
}

function mostrarErro(texto) {
  mensagem.innerHTML = texto;
  mensagem.classList.add("erro");
}

botaoAnterior.addEventListener("click", () => {
  window.location.href = `index.html?pagina=${pagina - 1}`;
});

botaoProxima.addEventListener("click", () => {
  window.location.href = `index.html?pagina=${pagina + 1}`;
});

carregarPersonagens();
