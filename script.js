document.addEventListener('DOMContentLoaded', () => {
    const cells = document.querySelectorAll('.palette td');
    const output = document.querySelector('#output');
    const historyList = document.querySelector('#historyList');

    const clearOutput = () => {
        output.innerHTML = '';
    };

    const showMessage = (color) => {
        const p = document.createElement('p');
        p.textContent = 'Hello world!';
        p.style.color = color;
        output.appendChild(p);
    };

    const addToHistory = (color) => {
        const li = document.createElement('li');
        li.textContent = color;
        historyList.appendChild(li);
    };

    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const color = cell.dataset.color;

            clearOutput();
            showMessage(color);
            addToHistory(color);
        });
    });
});