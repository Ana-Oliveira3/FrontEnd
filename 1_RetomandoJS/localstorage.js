// ================================
// BUSCANDO ELEMENTOS DO DOM
// ================================

// entrada de tarefa
const taskInput = document.getElementById('taskInput');

// botão de adicionar tarefa
const addTaskBtn = document.getElementById('addTaskBtn');

// lista de tarefas
const taskList = document.getElementById('taskList');

console.log(taskInput, addTaskBtn, taskList);

// essa variável vai armazenar todas as tarefas (agora como objetos: {text: string, completed: boolean})
let tasks = [];

// ================================
// LOCAL STORAGE
// ================================

// Função para SALVAR as tarefas no navegador
function saveTasks() {
    // Converte o array em texto (JSON)
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Função para CARREGAR as tarefas salvas
function loadTasks() {
    // Busca as tarefas salvas
    const storedTasks = localStorage.getItem('tasks');

    // Se existir algo salvo
    if (storedTasks) {
        // Converte o texto de volta para array de objetos
        tasks = JSON.parse(storedTasks);
    }
}

// Carrega as tarefas assim que a página abre
loadTasks();

// ================================
// EVENTO DE CLIQUE (ADICIONAR)
// ================================

// Ler o valor do input (ENTRADA da tarefa)
addTaskBtn.addEventListener('click', () => {

    // Remove espaços extras antes/depois do texto
    const taskText = taskInput.value.trim();

    // Validação: não permitir tarefa vazia
    if (taskText === '') {
        alert('Digite uma tarefa!');
        return;
    }

    // Adiciona a tarefa no array como objeto
    tasks.push({ text: taskText, completed: false });

    // Salva no LocalStorage
    saveTasks();

    // Limpa o input
    taskInput.value = '';

    // Atualiza a lista na tela
    renderTasks();
});

// ================================
// FUNÇÃO DE RENDERIZAÇÃO
// ================================

// Função para mostrar as tarefas na tela
function renderTasks() {

    // Limpa a lista antes de renderizar
    taskList.innerHTML = '';

    // Percorre o array de tarefas
    tasks.forEach((task, index) => {

        const li = document.createElement('li');

        // Se a tarefa estiver concluída
        if (task.completed) {
            // Container interno para empilhar emoji e texto verticalmente
            const taskContent = document.createElement('div');
            taskContent.classList.add('task-content');

            // Span para o emoji (linha de cima)
            const emojiSpan = document.createElement('span');
            emojiSpan.textContent = '✅';
            emojiSpan.classList.add('emoji');
            taskContent.appendChild(emojiSpan);

            // Span para o texto (linha de baixo, riscado)
            const textSpan = document.createElement('span');
            textSpan.textContent = task.text;
            textSpan.classList.add('completed');
            taskContent.appendChild(textSpan);

            li.appendChild(taskContent);
        } else {
            // Para tarefas não concluídas, apenas o texto normal
            li.textContent = task.text;
        }

        // Criando o botão para CONCLUIR a tarefa (verde)
        const completeBtn = document.createElement('button');
        completeBtn.textContent = 'Concluído';

        // Criando o botão para EXCLUIR a tarefa (vermelho)
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Excluir';

        // Evento de clique para CONCLUIR (marca como concluída)
        completeBtn.addEventListener('click', () => {
            completeTask(index);
        });

        // Evento de clique para EXCLUIR
        deleteBtn.addEventListener('click', () => {
            removeTask(index);
        });

        // Adiciona os botões ao item da lista (concluir primeiro, depois excluir)
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// ================================
// REMOVER TAREFA (EXCLUIR)
// ================================

function removeTask(index) {

    // Remove a tarefa do array
    tasks.splice(index, 1);

    // Atualiza o LocalStorage
    saveTasks();

    // Atualiza a tela
    renderTasks();
}

// ================================
// CONCLUIR TAREFA (marca como concluída, adiciona classe e emoji)
// ================================

function completeTask(index) {

    // Marca a tarefa como concluída (toggle, para caso queira desmarcar)
    tasks[index].completed = !tasks[index].completed;

    // Atualiza o LocalStorage
    saveTasks();

    // Atualiza a tela
    renderTasks();
}

// Renderiza as tarefas carregadas do LocalStorage
renderTasks();