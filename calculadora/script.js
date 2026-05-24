// 1. selecionamos la pantalla
const screen = document.getElementById('screen');

// 2. variable para almacenar lo que se escribe
let currentInput = '';

// 3. función que se ejecuta al hacer click en cualquier botón
document.addEventListener('click', function(e) {
    const target = e.target;

    //solo si hiciste click en el botón
    if (!target.classList.contains('key')) return;

    const action = target.dataset.action;
    const value = target.dataset.value;

    // 4. lógica para cada tipo de botón
    if (action == 'number') {
        currentInput += value;
        updateScreen();
    }

    if (action == 'operator') {
        currentInput += value;
        updateScreen();
    }

    if (action == 'clear') {
        currentInput = '';
        updateScreen();
    }

    if (action == 'delete') {
        currentInput = currentInput.slice(0, -1);
        updateScreen();
    }

    if (action == 'percentage') {
        currentInput = (eval(currentInput) / 100).toString();
        updateScreen();
    }

    if (action == 'calculate') {
        try {
            // evalúa la operación matemática
            const result = eval(currentInput);
            currentInput = result.toString();
            updateScreen();
        } catch (error) {
            screen.value = 'Error';
            setTimeout(() => {
                currentInput = '';
                updateScreen();
            }, 1500)
        }
        
    }
});

// actualiza la pantalla
function updateScreen() {
    screen.value = currentInput;
}

document.addEventListener('keydown', function(e) {
    if (e.key == 'Enter') {
        currentInput = eval(currentInput).toString();
        updateScreen();
    }
});