let estudiantes = [];

function agregarEstudiante() {
    let nombre = document.getElementById("nombre").value.trim();
    let nota = parseFloat(document.getElementById("nota").value);

    if (nombre === "") {
        alert("El nombre no puede estar vacío.");
        return;
    }

    if (isNaN(nota)) {
        alert("La nota debe ser un número válido.");
        return;
    }

    if (nota < 0 || nota > 100) {
        alert("La nota debe estar entre 0 y 100.");
        return;
    }

    estudiantes.push({ nombre: nombre, nota: nota });

    mostrarEstudiantes();
    calcularPromedio();

    // Limpieza de campos (mejora de usabilidad)
    document.getElementById("nombre").value = "";
    document.getElementById("nota").value = "";
}

function mostrarEstudiantes() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    estudiantes.forEach((est, index) => {
        lista.innerHTML += `
            <li>
                ${est.nombre} - ${est.nota}
                <button onclick="eliminar(${index})">Eliminar</button>
            </li>
        `;
    });
}

function eliminar(index) {
    estudiantes.splice(index, 1);
    mostrarEstudiantes();
    calcularPromedio();
}


function calcularPromedio() {
    let suma = 0;

    if (estudiantes.length === 0) {
        document.getElementById("promedio").innerText = "0.00";
        return;
    }

    estudiantes.forEach(est => {
        suma += est.nota;
    });

    let promedio = suma / estudiantes.length;

    document.getElementById("promedio").innerText = promedio.toFixed(2);
}