import { obterAccessToken } from "./auth.js";

const form = document.getElementById("chamados-form");
const cardContainer = document.getElementById("chamados");
const buttonPrioridadeAlta = document.getElementById("alta");
const buttonPrioridadeMedia = document.getElementById("media");
const buttonPrioridadeBaixa = document.getElementById("baixa");
const buttonPrioridadeTodas = document.getElementById("todas-prioridades");
const buttonProgressoTodos = document.getElementById("todos");
const buttonProgressoPendente = document.getElementById("pendente");
const buttonProgressoEmAndamento = document.getElementById("em-andamento");
const buttonProgressoConcluido = document.getElementById("concluido");
const searchInput = document.getElementById("search-input");

let filteredData;

const filtros = {
  prioridade: "todas",
  progresso: "todos",
  pesquisa: "",
};

const token = obterAccessToken();





let storedData = JSON.parse(localStorage.getItem("chamado")) || [];
aplicarFiltros();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = {
    solicitante: document.getElementById("solicitante").value.trim(),
    titulo: document.getElementById("titulo").value.trim(),
    descricao: document.getElementById("descricao").value.trim(),
    prioridade: document.getElementById("prioridade").value,
    progresso: "pendente",
    id: Date.now(),
  };

  if (!formData.solicitante || !formData.titulo || !formData.descricao) {
    alert("Por favor, preencha todos os campos obrigatórios.");
    return;
  }

  storedData.push(formData);
  localStorage.setItem("chamado", JSON.stringify(storedData));
  aplicarFiltros();
  form.reset();
});

function aplicarFiltros() {
  filteredData = storedData.filter((item) => {
    return (
      (filtros.prioridade === "todas" ||
        item.prioridade === filtros.prioridade) &&
      (filtros.progresso === "todos" || item.progresso === filtros.progresso) &&
      (filtros.pesquisa === "" ||
        item.titulo.toLowerCase().includes(filtros.pesquisa.toLowerCase()))
    );
  });
  renderCards(filteredData);
}

searchInput.addEventListener("input", () => {
  filtros.pesquisa = searchInput.value;
  aplicarFiltros();
});

function ativarBotaoStatus(botao) {
  const botoes = document.querySelectorAll(".status-button");
  botoes.forEach((b) => b.classList.remove("active"));
  botao.classList.add("active");
}

function ativarBotaoPrioridade(botao) {
  const botoes = document.querySelectorAll(".priority-button");

  botoes.forEach((b) => b.classList.remove("active"));
  botao.classList.add("active");
}

buttonPrioridadeAlta.addEventListener("click", () => {
  filtros.prioridade = "alta";
  aplicarFiltros();
  ativarBotaoPrioridade(buttonPrioridadeAlta);
});

buttonPrioridadeMedia.addEventListener("click", () => {
  filtros.prioridade = "media";
  aplicarFiltros();
  ativarBotaoPrioridade(buttonPrioridadeMedia);
});

buttonPrioridadeBaixa.addEventListener("click", () => {
  filtros.prioridade = "baixa";
  aplicarFiltros();
  ativarBotaoPrioridade(buttonPrioridadeBaixa);
});

buttonPrioridadeTodas.addEventListener("click", () => {
  filtros.prioridade = "todas";
  aplicarFiltros();
  ativarBotaoPrioridade(buttonPrioridadeTodas);
});

buttonProgressoTodos.addEventListener("click", () => {
  filtros.progresso = "todos";
  aplicarFiltros();
  ativarBotaoStatus(buttonProgressoTodos);
});

buttonProgressoPendente.addEventListener("click", () => {
  filtros.progresso = "pendente";
  aplicarFiltros();
  ativarBotaoStatus(buttonProgressoPendente);
});
buttonProgressoEmAndamento.addEventListener("click", () => {
  filtros.progresso = "em-andamento";
  aplicarFiltros();
  ativarBotaoStatus(buttonProgressoEmAndamento);
});

buttonProgressoConcluido.addEventListener("click", () => {
  filtros.progresso = "concluido";
  aplicarFiltros();
  ativarBotaoStatus(buttonProgressoConcluido);
});

function removerChamado(id) {
  storedData = storedData.filter((item) => item.id !== id);
  localStorage.setItem("chamado", JSON.stringify(storedData));
  aplicarFiltros();
}

function renderCards(data) {
  cardContainer.innerHTML = "";

  for (const item of data) {
    const card = document.createElement("article");
    card.classList.add("chamado-card");

    const id = document.createElement("h5");
    id.textContent = `#${item.id}`;
    id.classList.add("chamado-id");

    const prioridade = document.createElement("div");
    prioridade.classList.add("chamado-status");

    const removerButton = document.createElement("button");
    removerButton.textContent = "🗑️";
    removerButton.classList.add("remover-button");
    removerButton.addEventListener("click", () => {
      removerChamado(item.id);
    });

    const jBetweenDiv = document.createElement("div");
    jBetweenDiv.classList.add("justify-between");
    jBetweenDiv.appendChild(id);
    jBetweenDiv.appendChild(removerButton);
    card.appendChild(jBetweenDiv);

    // Solicitante do chamado
    const solicitante = document.createElement("h4");
    solicitante.textContent = `${item.solicitante}`;
    solicitante.classList.add("chamado-solicitante");
    card.appendChild(solicitante);

    // Título do chamado
    const titulo = document.createElement("h3");
    titulo.textContent = `${item.titulo}`;
    titulo.classList.add("chamado-card-title");
    card.appendChild(titulo);

    // Descrição do chamado
    const descricao = document.createElement("p");
    descricao.textContent = `${item.descricao}`;
    descricao.classList.add("chamado-card-description");
    card.appendChild(descricao);

    // Prioridade do chamado
    const mudarStatusButton = document.createElement("button");
    mudarStatusButton.textContent = "Mudar status";
    mudarStatusButton.classList.add("mudar-status-button");
    const span = document.createElement("span");

    if (item.progresso === "concluido") {
      const progresso = document.createElement("span");
      progresso.textContent = "Concluído";
      progresso.classList.add("concluido");
      prioridade.appendChild(progresso);
      card.style.borderLeft = "0.3rem solid #4cd964";
    } else if (item.progresso === "em-andamento") {
      const progresso = document.createElement("span");
      progresso.textContent = "Em andamento";
      progresso.classList.add("progresso");
      prioridade.appendChild(progresso);
      card.style.borderLeft = "0.3rem solid  #42f2ffd6";
    } else {
      const progresso = document.createElement("span");
      progresso.textContent = "Pendente";
      progresso.classList.add("pendente", "progresso-pendente");
      prioridade.appendChild(progresso);
      card.style.borderLeft = "0.3rem solid #ff6b6b";
    }

    if (item.prioridade === "alta") {
      span.textContent = "Alta";
      span.classList.add("prioridade", "prioridade-alta");
      prioridade.appendChild(span);
    }

    if (item.prioridade === "media") {
      span.textContent = "Média";
      span.classList.add("prioridade", "prioridade-media");
      prioridade.appendChild(span);
    }

    if (item.prioridade === "baixa") {
      span.textContent = "Baixa";
      span.classList.add("prioridade", "prioridade-baixa");
      prioridade.appendChild(span);
    }

    mudarStatusButton.addEventListener("click", () => {
      if (item.progresso === "pendente") {
        item.progresso = "em-andamento";
      } else if (item.progresso === "em-andamento") {
        item.progresso = "concluido";
      }
      localStorage.setItem("chamado", JSON.stringify(storedData));

      aplicarFiltros();
    });

    const bottomDiv = document.createElement("div");
    bottomDiv.classList.add("justify-between");
    bottomDiv.appendChild(prioridade);
    bottomDiv.appendChild(mudarStatusButton);
    card.appendChild(bottomDiv);

    cardContainer.appendChild(card);
  }
}
