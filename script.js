// Recupera tarefas do localStorage
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Função para salvar no localStorage
function salvarTarefas() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Renderiza lista de tarefas
function renderizarTarefas(filtro = "") {
  const lista = document.getElementById("taskList");
  lista.innerHTML = "";

  const filtradas = tarefas.filter(t => t.titulo.toLowerCase().includes(filtro.toLowerCase()));

  if (filtradas.length === 0) {
    lista.innerHTML = "<p>Não há tarefas cadastradas.</p>";
    return;
  }

  filtradas.forEach((tarefa, index) => {
    const div = document.createElement("div");
    div.className = "task " + (tarefa.status === "Concluída" ? "concluida" : "");
    div.innerHTML = `
      <h3>${tarefa.titulo}</h3>
      <p>${tarefa.descricao}</p>
      <p>Data: ${tarefa.dataCriacao}</p>
      <p>Prioridade: ${tarefa.prioridade}</p>
      <p>Status: ${tarefa.status}</p>
      <button onclick="concluirTarefa(${index})">Concluir</button>
      <button onclick="editarTarefa(${index})">Editar</button>
      <button onclick="excluirTarefa(${index})">Excluir</button>
    `;
    lista.appendChild(div);
  });
}

// Adiciona nova tarefa
document.getElementById("taskForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const titulo = document.getElementById("titulo").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const prioridade = document.getElementById("prioridade").value;

  if (!titulo || !descricao) {
    alert("Preencha todos os campos!");
    return;
  }

  const novaTarefa = {
    titulo,
    descricao,
    dataCriacao: new Date().toLocaleDateString(),
    prioridade,
    status: "Pendente"
  };

  tarefas.push(novaTarefa);
  salvarTarefas();
  renderizarTarefas();
  this.reset();
});

// Funções de gerenciamento
function concluirTarefa(index) {
  tarefas[index].status = "Concluída";
  salvarTarefas();
  renderizarTarefas();
}

function editarTarefa(index) {
  const novoTitulo = prompt("Novo título:", tarefas[index].titulo);
  const novaDescricao = prompt("Nova descrição:", tarefas[index].descricao);
  if (novoTitulo && novaDescricao) {
    tarefas[index].titulo = novoTitulo;
    tarefas[index].descricao = novaDescricao;
    salvarTarefas();
    renderizarTarefas();
  }
}

// Excluir tarefa com confirmação
function excluirTarefa(index) {
  const confirmar = confirm("Tem certeza que deseja excluir esta tarefa?");
  if (confirmar) {
    tarefas.splice(index, 1);
    salvarTarefas();
    renderizarTarefas();
    alert("Tarefa excluída com sucesso!");
  }
}

// Pesquisa
document.getElementById("search").addEventListener("input", function() {
  renderizarTarefas(this.value);
});

// Inicializa
renderizarTarefas();