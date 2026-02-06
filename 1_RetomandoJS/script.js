// Buscando elementos com DOM
// entrada de Tarefa
const taskInput = document.getElementById('taskInput');
// botão de adicionar tarefa
const addTaskBtn = document.getElementById('addTaskBtn');
// lista de tarefas
const taskList = document.getElementById('taskList');

console.log(taskInput, addTaskBtn, taskList);

//essa variavel vai armazenar todas as tarefas
let tasks = [];

// Adicionando com o push (empurrar)
tasks.push('Estudando JS');
console.log(tasks);

//  COMENTAR: CTRL + K + C
//  DESCOMENTAR: CTRL + K + U

// Ler o valor do Input(ENTRADA da tarefa)
addTaskBtn.addEventListener('click', () => {
    //forma01
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Digite uma tarefa!');
        return;
    }

    tasks.push(taskText);

    // Chamar o Render(ver) das tarefas
    taskInput.value = '';
    renderTasks();
});

// Função para aparecer as tarefas na tela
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
            // Span para o emoji (não riscado)
            const emojiSpan = document.createElement('span');
            emojiSpan.textContent = '✅ ';
            li.appendChild(emojiSpan);

            // Span para o texto (riscado)
            const textSpan = document.createElement('span');
            textSpan.textContent = task.text;
            textSpan.classList.add('completed');
            li.appendChild(textSpan);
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

function removeTask(index){
    // vai no array(lista de tarefas) e remove a tarefa
    tasks.splice(index, 1);
    // depois mostra a lista, mas
    // sem a tarefa que foi removida
    renderTasks();
}

function concluirTarefa(index) {
    tasks.splice(index, 1);
    renderTasks();
}
