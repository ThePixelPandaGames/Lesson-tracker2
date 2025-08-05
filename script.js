
const avgIncome = 11.81;
const goal = 1500;

function createCheckboxes(id, count, labelPrefix) {
    const container = document.getElementById(id);
    for (let i = 1; i <= count; i++) {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        const span = document.createElement('span');
        checkbox.type = 'checkbox';
        checkbox.dataset.price = avgIncome;
        checkbox.onchange = updateProgress;
        span.textContent = `${labelPrefix} ${i}`;
        label.appendChild(checkbox);
        label.appendChild(span);
        container.appendChild(label);
    }
}

function updateProgress() {
    const boxes = document.querySelectorAll('input[type="checkbox"]');
    const checked = [...boxes].filter(b => b.checked).length;
    const income = (checked * avgIncome).toFixed(2);
    document.getElementById("status").innerHTML =
        `${checked}/30 Lektionen diesen Monat<br>${income} $ von ${goal} $ erreicht`;
    if (this.checked) {
        document.getElementById("check-sound").play();
    }
}

function resetWeek() {
    const boxes = document.querySelectorAll('input[type="checkbox"]');
    boxes.forEach(b => b.checked = false);
    updateProgress();
}

createCheckboxes("weekday-lessons", 27, "Lektion");
createCheckboxes("sunday-lessons", 3, "Lektion");
updateProgress();
