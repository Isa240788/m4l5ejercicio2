'use strict';

// =========================
// Referencias HTML
// =========================
const divPacientes = document.getElementById("pacientes");
const btnComenzar = document.getElementById("comenzar");
const btnReiniciar = document.getElementById("reiniciar");
const totalSpan = document.getElementById("total");
const promedioSpan = document.getElementById("promedio");

// =========================
// Variables de estado
// =========================
let pacientes = [];

// =========================
// Función principal
// =========================
async function iniciarRegistro() {

    // Bloquear botones mientras se ejecuta el proceso
    btnComenzar.disabled = true;
    btnReiniciar.disabled = true;

    // Reinicio de estado
    pacientes = [];
    divPacientes.innerHTML = "";
    totalSpan.textContent = "0";
    promedioSpan.textContent = "-";

    // 1️⃣ Instrucciones iniciales
    await Swal.fire({
        title: "Registro de Pacientes 🌸",
        html: `
            <p>Registraremos pacientes paso a paso.</p>
            <p>Datos solicitados:</p>
            <ul style="text-align:left">
                <li>Nombre</li>
                <li>Edad</li>
                <li>Peso</li>
                <li>Sexo</li>
            </ul>
            <p><b>Ejemplo:</b> Ana, 25 años, 60 kg, Mujer</p>
        `,
        icon: "info",
        confirmButtonText: "Continuar"
    });

    // 2️⃣ Cantidad de pacientes
    const { value: cantidad } = await Swal.fire({
        title: "Cantidad de pacientes",
        input: "number",
        inputAttributes: { min: 1 },
        inputValidator: v => {
            if (!v || v <= 0) return "Ingresa un número válido mayor a 0";
        }
    });

    // 3️⃣ Registro de pacientes
    for (let i = 0; i < cantidad; i++) {

        // Nombre (sin números)
        const { value: nombre } = await Swal.fire({
            title: `Paciente ${i + 1} - Nombre`,
            input: "text",
            inputValidator: v => {
                if (!v || /\d/.test(v)) {
                    return "El nombre no debe contener números";
                }
            }
        });

        // Edad
        const { value: edad } = await Swal.fire({
            title: `Paciente ${i + 1} - Edad`,
            input: "number",
            inputAttributes: { min: 1 },
            inputValidator: v => {
                if (!v || v <= 0) return "Edad inválida";
            }
        });

        // Peso (acepta coma o punto)
        const { value: pesoInput } = await Swal.fire({
            title: `Paciente ${i + 1} - Peso (kg)`,
            input: "text",
            inputPlaceholder: "Ej: 60.5 o 60,5",
            inputValidator: v => {
                const num = parseFloat(v.replace(',', '.'));
                if (!v || isNaN(num) || num <= 0) {
                    return "Peso inválido";
                }
            }
        });

        const peso = parseFloat(pesoInput.replace(',', '.'));

        // Sexo con select
        const { value: sexo } = await Swal.fire({
            title: `Paciente ${i + 1} - Sexo`,
            input: "select",
            inputOptions: {
                H: "Hombre",
                M: "Mujer"
            },
            inputPlaceholder: "Selecciona una opción",
            inputValidator: v => {
                if (!v) return "Debes seleccionar una opción";
            }
        });

        // Objeto paciente
        const paciente = {
            nombre,
            edad: Number(edad),
            peso: Number(peso),
            sexo
        };

        pacientes.push(paciente);
        mostrarPaciente(paciente);
        actualizarDashboard();
    }

    // Habilitar reinicio
    btnReiniciar.disabled = false;

    await Swal.fire({
        icon: "success",
        title: "Registro completado 🎉",
        text: "Todos los pacientes fueron registrados correctamente"
    });
}

// =========================
// Mostrar paciente en HTML
// =========================
function mostrarPaciente(paciente) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <p><strong>Nombre:</strong> ${paciente.nombre}</p>
        <p><strong>Edad:</strong> ${paciente.edad}</p>
        <p><strong>Peso:</strong> ${paciente.peso} kg</p>
        <p><strong>Sexo:</strong> ${paciente.sexo}</p>
    `;
    divPacientes.appendChild(card);
}

// =========================
// Actualizar dashboard
// =========================
function actualizarDashboard() {
    if (pacientes.length === 0) return;

    totalSpan.textContent = pacientes.length;

    const suma = pacientes.reduce((acc, p) => acc + p.peso, 0);
    const promedio = suma / pacientes.length;

    promedioSpan.textContent = promedio.toFixed(2) + " kg";
}

// =========================
// Reiniciar aplicación
// =========================
function reiniciar() {
    pacientes = [];
    divPacientes.innerHTML = "";
    totalSpan.textContent = "0";
    promedioSpan.textContent = "-";

    btnComenzar.disabled = false;
    btnReiniciar.disabled = true;
}

// =========================
// Eventos
// =========================
btnComenzar.addEventListener("click", iniciarRegistro);
btnReiniciar.addEventListener("click", reiniciar);
