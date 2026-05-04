const taskNameInput = document.getElementById('taskName');
const taskHoursInput = document.getElementById('taskHours');
const taskRateInput = document.getElementById('taskRate');
const addBtn = document.getElementById('addBtn');
const taskBody = document.getElementById('taskBody');

const totalHoursEl = document.getElementById('totalHours');
const totalPriceEl = document.getElementById('totalPrice');

let tasks = [];

function updateTable() {
    taskBody.innerHTML = '';
    let totalH = 0;
    let totalMoney = 0;

    tasks.forEach((task, index) => {
        const rowTotal = task.hours * task.rate;
        totalH += task.hours;
        totalMoney += rowTotal;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${task.name}</td>
            <td>${task.hours}h</td>
            <td>R$ ${task.rate.toFixed(2)}</td>
            <td><strong>R$ ${rowTotal.toFixed(2)}</strong></td>
            <td><button class="btn-delete" onclick="removeTask(${index})">🗑️</button></td>
        `;
        taskBody.appendChild(tr);
    });

    totalHoursEl.innerText = `${totalH}h`;
    totalPriceEl.innerText = `R$ ${totalMoney.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
}

function addTask() {
    const name = taskNameInput.value;
    const hours = parseFloat(taskHoursInput.value);
    const rate = parseFloat(taskRateInput.value);

    if (name === '' || isNaN(hours) || isNaN(rate)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    tasks.push({ name, hours, rate });
    
    // Limpa o campo de nome após adicionar
    taskNameInput.value = '';
    updateTable();
}

function removeTask(index) {
    tasks.splice(index, 1);
    updateTable();
}

addBtn.addEventListener('click', addTask);