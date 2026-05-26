//1. seleccionando los elementos del DOM
const sumarBtn = document.getElementById('sumarBtn');
const resultadoDiv = document.getElementById('resultado');

//2. función para sumar dos números
function sumarDosNumeros() {
    //3. pedimos el primer número al usuario
    const numero1 = prompt('Ingrese el primer número:');

    //4. pedimos el segundo número al usuario
    const numero2 = prompt('Ingrese el segundo número:');

    //5. convertimos de string a número (muy importante para realizar la suma correctamente)
    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);

    //6. verificamos que sean números válidos
    if (isNaN(num1) || isNaN(num2)) {
        alert("Por favor, ingrese números válidos.");
        return; //sale de la función si no son números válidos
    }

    //7. calcula la suma
    const suma = num1 + num2;

    //8. mostramos el resultado en el div correspondiente
    resultadoDiv.innerHTML = `<strong>Resultado:</strong><br> ${num1} + ${num2} = <strong>${suma}</strong>`;

    //9. hacemos que el resultado sea visible (en caso de que esté oculto)
    resultadoDiv.classList.add('mostrar');
} 

//10. agregamos el evento click al botón para ejecutar la función de suma
sumarBtn.addEventListener('click', sumarDosNumeros);