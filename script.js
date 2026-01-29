// ╔════════════════════════════════════════════════════════════════════════════════╗
// ║                     GESTOR DE SALUD - IMC                                      ║
// ║                    Aplicación de Gestión de Pacientes                          ║
// ║                                                                                ║
// ║  DESCRIPCIÓN: Aplicación integral para gestión de pacientes, cálculo de IMC,   ║
// ║  operaciones matemáticas, análisis de ejercicios y estadísticas.               ║
// ║                                                                                ║
// ║  AUTOR: Sistema de Salud v2.0                                                 ║
// ║  FECHA: Enero 2026                                                            ║
// ╚════════════════════════════════════════════════════════════════════════════════╝

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 1: OBJETO BASE PACIENTE - Propiedades y Métodos
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Objeto base que define la estructura y métodos de un paciente
 * 
 * Propiedades:
 * - nombre: Nombre del paciente (string)
 * - apellido: Apellido del paciente (string)
 * - peso: Peso en kilogramos (number)
 * - estatura: Altura en metros (number)
 * 
 * Métodos:
 * - calcularImc(): Calcula el Índice de Masa Corporal
 * - estadoPaciente(): Clasifica el estado de salud según IMC
 * - getEstadoColor(): Retorna color según estado de salud
 */
const paciente = {
    nombre: "",
    apellido: "",
    peso: 0,
    estatura: 0,
    id: null,

    /**
     * Calcula el Índice de Masa Corporal (IMC)
     * Fórmula: peso / (estatura²)
     * @returns {string} IMC redondeado a un decimal
     */
    calcularImc: function () {
        return (this.peso / Math.pow(this.estatura, 2)).toFixed(1);
    },

    /**
     * Determina el estado de salud basado en el IMC
     * Clasificación OMS:
     * - IMC < 18.5: Bajo peso
     * - 18.5 ≤ IMC < 25: Peso normal
     * - 25 ≤ IMC < 30: Sobrepeso
     * - IMC ≥ 30: Obesidad
     * @returns {string} Estado de salud del paciente
     */
    estadoPaciente: function () {
        const imc = parseFloat(this.calcularImc());

        if (imc < 18.5) {
            return "Bajo peso";
        } else if (imc < 25) {
            return "Peso normal";
        } else if (imc < 30) {
            return "Sobrepeso";
        } else {
            return "Obesidad";
        }
    },

    /**
     * Retorna el color de clasificación según el estado de salud
     * Colores Bootstrap: warning, success, warning, danger
     * @returns {string} Color en formato Bootstrap
     */
    getEstadoColor: function () {
        const imc = parseFloat(this.calcularImc());
        if (imc < 18.5) return "warning";
        else if (imc < 25) return "success";
        else if (imc < 30) return "warning";
        else return "danger";
    }
};

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 2: FUNCIONES DE GESTIÓN DE DATOS - localStorage
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Obtiene la lista de pacientes almacenados en localStorage
 * @returns {Array} Array de objetos paciente o array vacío si no hay datos
 */
const obtener = () => {
    console.log("📂 Obteniendo pacientes del localStorage");
    const datos = JSON.parse(localStorage.getItem("pacientes")) || [];
    return datos;
};

/**
 * Guarda la lista de pacientes en localStorage
 * @param {Array} data - Array de objetos paciente a guardar
 */
const guardar = (data) => {
    console.log("💾 Guardando pacientes en localStorage");
    localStorage.setItem("pacientes", JSON.stringify(data));
};

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 3: GESTOR DE EJERCICIOS - Arreglo de Objetos
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Base de datos de ejercicios disponibles
 * Cada ejercicio contiene información de:
 * - id: Identificador único
 * - nombre: Nombre del ejercicio
 * - tipo: Categoría (Cardio, Fuerza, Flexibilidad)
 * - intensidad: Nivel de dificultad (Baja, Media, Alta)
 * - duracion: Tiempo recomendado en minutos
 * - calorias: Calorías quemadas aproximadas
 */
const ejercicios = [
    { id: 1, nombre: "Caminar", tipo: "Cardio", intensidad: "Baja", duracion: 30, calorias: 150 },
    { id: 2, nombre: "Correr", tipo: "Cardio", intensidad: "Alta", duracion: 20, calorias: 300 },
    { id: 3, nombre: "Sentadillas", tipo: "Fuerza", intensidad: "Media", duracion: 15, calorias: 100 },
    { id: 4, nombre: "Flexiones", tipo: "Fuerza", intensidad: "Alta", duracion: 10, calorias: 80 },
    { id: 5, nombre: "Yoga", tipo: "Flexibilidad", intensidad: "Baja", duracion: 45, calorias: 120 },
    { id: 6, nombre: "Natación", tipo: "Cardio", intensidad: "Media", duracion: 45, calorias: 400 },
    { id: 7, nombre: "Ciclismo", tipo: "Cardio", intensidad: "Media", duracion: 60, calorias: 500 },
    { id: 8, nombre: "Levantamiento de pesas", tipo: "Fuerza", intensidad: "Alta", duracion: 30, calorias: 200 },
    { id: 9, nombre: "Pilates", tipo: "Flexibilidad", intensidad: "Media", duracion: 50, calorias: 180 },
    { id: 10, nombre: "Estiramientos", tipo: "Flexibilidad", intensidad: "Baja", duracion: 20, calorias: 50 }
];

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 4: VALIDACIÓN DE FORMULARIO - Lógica de validación
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Valida los datos del formulario de registro de paciente
 * Verifica:
 * - Nombre válido (mínimo 2 caracteres)
 * - Apellido válido (mínimo 2 caracteres)
 * - Peso válido (número entre 1 y 500 kg)
 * - Estatura válida (número entre 0.5 y 3 metros)
 * 
 * @returns {boolean} true si todos los campos son válidos, false en caso contrario
 */
const validarFormulario = () => {
    let valido = true;
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const peso = parseFloat(document.getElementById('peso').value);
    const estatura = parseFloat(document.getElementById('estatura').value);

    // Limpiar mensajes de error previos
    document.querySelectorAll('.text-danger').forEach(el => el.classList.add('d-none'));

    // Validar nombre
    if (!nombre || nombre.length < 2) {
        document.getElementById('error-nombre').textContent = 'El nombre debe tener al menos 2 caracteres';
        document.getElementById('error-nombre').classList.remove('d-none');
        valido = false;
    }

    // Validar apellido
    if (!apellido || apellido.length < 2) {
        document.getElementById('error-apellido').textContent = 'El apellido debe tener al menos 2 caracteres';
        document.getElementById('error-apellido').classList.remove('d-none');
        valido = false;
    }

    // Validar peso
    if (isNaN(peso) || peso <= 0 || peso > 500) {
        document.getElementById('error-peso').textContent = 'Ingresa un peso válido (1-500 kg)';
        document.getElementById('error-peso').classList.remove('d-none');
        valido = false;
    }

    // Validar estatura
    if (isNaN(estatura) || estatura <= 0 || estatura > 3) {
        document.getElementById('error-estatura').textContent = 'Ingresa una estatura válida (0.5-3 m)';
        document.getElementById('error-estatura').classList.remove('d-none');
        valido = false;
    }

    return valido;
};

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 5: GESTIÓN DE TABLA DE PACIENTES - Actualización dinámica
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Actualiza la tabla de pacientes en la interfaz
 * Utiliza FOR para iterar sobre todos los pacientes
 * Genera filas HTML dinámicamente con información del paciente y botones de acción
 */
const datosTabla = () => {
    const tabla_pacientes = document.getElementById('tabla-pacientes');
    const pacientes = obtener();

    console.log("📋 Actualizando tabla. Total de pacientes:", pacientes.length);

    if (pacientes.length === 0) {
        tabla_pacientes.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    <i class="fas fa-inbox"></i> Sin registros aún
                </td>
            </tr>
        `;
        actualizarEstadisticas();
        return;
    }

    tabla_pacientes.innerHTML = "";

    // Usar FOR para recorrer el arreglo de pacientes
    for (let i = 0; i < pacientes.length; i++) {
        const p = pacientes[i];
        Object.setPrototypeOf(p, paciente);
        const estadoColor = p.getEstadoColor();

        console.log(`Fila ${i + 1}: ${p.nombre} ${p.apellido} - IMC: ${p.calcularImc()}`);

        tabla_pacientes.innerHTML += `
            <tr>
                <td class="fw-bold">${p.nombre} ${p.apellido}</td>
                <td>${p.peso} kg</td>
                <td>${p.estatura} m</td>
                <td><span class="badge bg-primary">${p.calcularImc()}</span></td>
                <td><span class="badge bg-${estadoColor}">${p.estadoPaciente()}</span></td>
                <td class="text-center">
                    <button class="btn btn-sm btn-danger" onclick="eliminarPaciente(${i})" title="Eliminar">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>    
        `;
    }

    actualizarEstadisticas();
};

/**
 * Actualiza las estadísticas mostradas en tarjetas
 * Calcula:
 * - Total de pacientes registrados
 * - Cantidad de pacientes con peso normal
 */
const actualizarEstadisticas = () => {
    const pacientes = obtener();
    const total = pacientes.length;
    let pesoNormal = 0;

    // Iterar sobre pacientes para contar peso normal
    pacientes.forEach(p => {
        Object.setPrototypeOf(p, paciente);
        if (p.estadoPaciente() === "Peso normal") {
            pesoNormal++;
        }
    });

    console.log(`📊 Estadísticas: Total=${total}, Peso Normal=${pesoNormal}`);

    document.getElementById('contador-pacientes').textContent = total;
    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-normal').textContent = pesoNormal;
};

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 6: FUNCIONES DE INTERFAZ - Manejo de alertas y limpiezas
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Muestra una alerta en la interfaz con un mensaje y tipo de alerta específico
 * @param {string} mensaje - Contenido del mensaje a mostrar
 * @param {string} tipo - Tipo de alerta (info, success, warning, danger)
 */
const mostrarAlerta = (mensaje, tipo = 'info') => {
    const alertElement = document.getElementById('alert');
    alertElement.className = `alert alert-${tipo}`;
    alertElement.classList.remove('d-none');
    document.getElementById('resultado').innerHTML = mensaje;
};

/**
 * Limpia el formulario de registro de pacientes
 */
const limpiarFormulario = () => {
    document.getElementById('nombre').value = '';
    document.getElementById('apellido').value = '';
    document.getElementById('peso').value = '';
    document.getElementById('estatura').value = '';
    document.querySelectorAll('.text-danger').forEach(el => el.classList.add('d-none'));
};

/**
 * Oculta la alerta de la interfaz
 */
const limpiarAlert = () => {
    document.getElementById('alert').classList.add('d-none');
};

/**
 * Limpia el almacenamiento de pacientes y actualiza la interfaz
 */
const limpiarStorage = () => {
    console.warn("⚠️ Eliminando todos los registros de localStorage");
    localStorage.removeItem('pacientes');
    datosTabla();
    limpiarAlert();
    mostrarAlerta('Todos los registros han sido eliminados', 'info');
};

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 7: GESTIÓN DE PACIENTES - Operaciones CRUD
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Elimina un paciente del registro
 * Solicita confirmación del usuario antes de eliminar
 * @param {number} index - Índice del paciente a eliminar en el arreglo
 */
const eliminarPaciente = (index) => {
    console.log(`🗑️ Intentando eliminar paciente en índice ${index}`);
    
    const pacientes = obtener();
    const pacienteEliminado = pacientes[index];
    
    if (confirm(`¿Deseas eliminar a ${pacienteEliminado.nombre} ${pacienteEliminado.apellido}?`)) {
        pacientes.splice(index, 1);
        guardar(pacientes);
        
        console.log(`✓ Paciente ${pacienteEliminado.nombre} ${pacienteEliminado.apellido} eliminado. Pacientes restantes: ${pacientes.length}`);
        alert(`✓ ${pacienteEliminado.nombre} ${pacienteEliminado.apellido} ha sido eliminado`);
        datosTabla();
        mostrarAlerta('Paciente eliminado correctamente', 'success');
    } else {
        console.log("⚠️ Usuario canceló la eliminación del paciente");
    }
};

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 8: EVENTOS DEL FORMULARIO - Listeners
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * EVENT LISTENER: Click en botón "Agregar Paciente"
 * Valida formulario, crea paciente, lo guarda y actualiza la interfaz
 */
document.getElementById('btn-paciente').addEventListener('click', e => {
    console.log("➕ Intentando agregar paciente desde el formulario");

    if (!validarFormulario()) {
        console.error("❌ Validación fallida. Revisa los campos requeridos.");
        return;
    }

    const nuevoPaciente = Object.create(paciente);

    nuevoPaciente.nombre = document.getElementById('nombre').value.trim();
    nuevoPaciente.apellido = document.getElementById('apellido').value.trim();
    nuevoPaciente.peso = parseFloat(document.getElementById('peso').value);
    nuevoPaciente.estatura = parseFloat(document.getElementById('estatura').value);
    nuevoPaciente.id = Date.now();

    console.log("✓ Nuevo paciente creado:", {
        nombre: nuevoPaciente.nombre,
        apellido: nuevoPaciente.apellido,
        peso: nuevoPaciente.peso + " kg",
        estatura: nuevoPaciente.estatura + " m"
    });

    const imc = parseFloat(nuevoPaciente.calcularImc());
    const estado = nuevoPaciente.estadoPaciente();
    const colorEstado = nuevoPaciente.getEstadoColor();

    console.log(`📈 Cálculos: IMC = ${imc}, Estado = ${estado}, Color = ${colorEstado}`);

    const cadena = `<strong>${nuevoPaciente.nombre} ${nuevoPaciente.apellido}</strong> registrado exitosamente`;
    const detalles = `IMC: <strong>${imc}</strong> | Estado: <strong>${estado}</strong>`;
    
    document.getElementById('resultado').innerHTML = cadena;
    document.getElementById('detalles-imc').innerHTML = detalles;
    
    mostrarAlerta(cadena, colorEstado);

    const pacientes = obtener();
    pacientes.push(nuevoPaciente);
    guardar(pacientes);

    console.log(`✓ Paciente guardado en localStorage. Total: ${pacientes.length}`);

    limpiarFormulario();
    datosTabla();
});

/**
 * EVENT LISTENER: Click en botón "Limpiar Formulario"
 */
document.getElementById('btn-limpiar').addEventListener('click', e => {
    console.log("🧹 Limpiando formulario");
    limpiarFormulario();
    limpiarAlert();
});

/**
 * EVENT LISTENER: Click en botón "Limpiar Storage"
 */
document.getElementById('btn-limpiar-storage').addEventListener('click', e => {
    console.log("🗑️ Usuario solicitó eliminar todos los registros");
    if (confirm('¿Estás seguro de que deseas eliminar todos los registros? Esta acción no se puede deshacer.')) {
        limpiarStorage();
    } else {
        console.log("⚠️ Usuario canceló la eliminación de registros");
    }
});

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 9: ENTRADA CON PROMPT - Registro alternativo
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Agrega un paciente utilizando prompt() para solicitar datos
 * Valida cada entrada antes de guardar
 * Utiliza alert() para mostrar resultado o error
 */
const agregarPacienteConPrompt = () => {
    console.log("=== 📋 INICIANDO REGISTRO DE PACIENTE POR PROMPT ===");
    
    const nombre = prompt("👤 Ingresa el nombre del paciente:");
    if (nombre === null) {
        console.warn("⚠️ Usuario canceló el ingreso de nombre");
        return;
    }
    if (nombre.trim().length < 2) {
        alert("❌ El nombre debe tener al menos 2 caracteres");
        console.error("Nombre inválido:", nombre);
        return;
    }
    console.log("✓ Nombre ingresado:", nombre);

    const apellido = prompt("👤 Ingresa el apellido del paciente:");
    if (apellido === null) {
        console.warn("⚠️ Usuario canceló el ingreso de apellido");
        return;
    }
    if (apellido.trim().length < 2) {
        alert("❌ El apellido debe tener al menos 2 caracteres");
        console.error("Apellido inválido:", apellido);
        return;
    }
    console.log("✓ Apellido ingresado:", apellido);

    const pesoStr = prompt("⚖️ Ingresa el peso en kg (ej: 70):");
    if (pesoStr === null) {
        console.warn("⚠️ Usuario canceló el ingreso de peso");
        return;
    }
    const peso = parseFloat(pesoStr);
    if (isNaN(peso) || peso <= 0 || peso > 500) {
        alert("❌ Peso inválido. Ingresa un número entre 1 y 500");
        console.error("Peso inválido:", pesoStr);
        return;
    }
    console.log("✓ Peso ingresado:", peso, "kg");

    const estaturaStr = prompt("📏 Ingresa la estatura en metros (ej: 1.75):");
    if (estaturaStr === null) {
        console.warn("⚠️ Usuario canceló el ingreso de estatura");
        return;
    }
    const estatura = parseFloat(estaturaStr);
    if (isNaN(estatura) || estatura <= 0 || estatura > 3) {
        alert("❌ Estatura inválida. Ingresa un número entre 0.5 y 3");
        console.error("Estatura inválida:", estaturaStr);
        return;
    }
    console.log("✓ Estatura ingresada:", estatura, "m");

    // Crear paciente
    const nuevoPaciente = Object.create(paciente);
    nuevoPaciente.nombre = nombre.trim();
    nuevoPaciente.apellido = apellido.trim();
    nuevoPaciente.peso = peso;
    nuevoPaciente.estatura = estatura;
    nuevoPaciente.id = Date.now();

    const imc = nuevoPaciente.calcularImc();
    const estado = nuevoPaciente.estadoPaciente();

    console.log("✓ Paciente creado:", nuevoPaciente);
    console.log("📊 IMC calculado:", imc);
    console.log("🏥 Estado de salud:", estado);

    // Guardar
    const pacientes = obtener();
    pacientes.push(nuevoPaciente);
    guardar(pacientes);

    console.log(`✓ Paciente guardado en localStorage. Total de pacientes: ${pacientes.length}`);

    // Mostrar confirmación
    const mensaje = `✅ ¡Paciente registrado exitosamente!\n\nNombre: ${nuevoPaciente.nombre} ${nuevoPaciente.apellido}\nPeso: ${peso} kg\nEstatura: ${estatura} m\nIMC: ${imc}\nEstado: ${estado}`;
    alert(mensaje);
    console.log(mensaje);
    
    datosTabla();
};
/**
 * EVENT LISTENER: Atajo Ctrl+P para agregar paciente con prompt
 */
document.addEventListener('keydown', (event) => {
    if (event.ctrlKey && event.key === 'p') {
        event.preventDefault();
        console.log("⌨️ Atajo Ctrl+P presionado");
        agregarPacienteConPrompt();
    }
});

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 10: CALCULADORA MATEMÁTICA - INTERFAZ
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Interfaz principal de la calculadora
 * Solicita dos números y una operación al usuario mediante prompt()
 * Demuestra:
 * - Uso de prompt() para entrada de usuario
 * - Uso de alert() para salida
 * - Validación de datos (isNaN, null checks)
 * - Estructuras condicionales (if/else, switch)
 * - Manipulación del DOM
 * 
 * CONCEPTOS JAVASCRIPT:
 * - Variables const para constantes
 * - try/catch para manejo de errores
 * - Switch para múltiples opciones
 * - Operadores ternarios
 * - Template literals para strings
 * 
 * @returns {void} No retorna valor, pero modifica el DOM
 * @example calculadoraInterfaz(); // Inicia la calculadora
 */
const calculadoraInterfaz = () => {
    console.log("🧮 === INICIANDO CALCULADORA MATEMÁTICA ===");
    
    // Variable const para validación
    const OPERACIONES_VALIDAS = ['+', '-', '*', '/', 'suma', 'resta', 'multiplicacion', 'division'];
    
    // Solicitar primer número
    const numero1Str = prompt("🔢 Ingresa el primer número:");
    if (numero1Str === null) {
        console.warn("⚠️ Usuario canceló la operación");
        return;
    }
    
    const numero1 = parseFloat(numero1Str);
    if (isNaN(numero1)) {
        alert("❌ El primer valor no es un número válido");
        console.error("Número 1 inválido:", numero1Str);
        return;
    }
    console.log("✓ Primer número:", numero1);
    
    // Solicitar segundo número
    const numero2Str = prompt("🔢 Ingresa el segundo número:");
    if (numero2Str === null) {
        console.warn("⚠️ Usuario canceló la operación");
        return;
    }
    
    const numero2 = parseFloat(numero2Str);
    if (isNaN(numero2)) {
        alert("❌ El segundo valor no es un número válido");
        console.error("Número 2 inválido:", numero2Str);
        return;
    }
    console.log("✓ Segundo número:", numero2);
    
    // Solicitar operación
    const operacionStr = prompt("➕ ¿Qué operación deseas realizar?\nOpciones: +, -, *, /\n(suma, resta, multiplicacion, division)");
    if (operacionStr === null) {
        console.warn("⚠️ Usuario canceló la operación");
        return;
    }
    
    const operacion = operacionStr.toLowerCase().trim();
    console.log("✓ Operación solicitada:", operacion);
    
    // Validar operación
    if (!OPERACIONES_VALIDAS.includes(operacion)) {
        alert("❌ Operación no válida. Usa: +, -, *, / o sus nombres");
        console.error("Operación no válida:", operacion);
        return;
    }
    
    // Realizar cálculo usando switch
    let resultado;
    let nombreOperacion;
    
    try {
        switch (operacion) {
            case '+':
            case 'suma':
                resultado = sumar(numero1, numero2);
                nombreOperacion = 'Suma';
                break;
            case '-':
            case 'resta':
                resultado = restar(numero1, numero2);
                nombreOperacion = 'Resta';
                break;
            case '*':
            case 'multiplicacion':
                resultado = multiplicar(numero1, numero2);
                nombreOperacion = 'Multiplicación';
                break;
            case '/':
            case 'division':
                if (numero2 === 0) {
                    alert("❌ No se puede dividir entre cero");
                    console.error("Intento de división entre cero");
                    return;
                }
                resultado = dividir(numero1, numero2);
                nombreOperacion = 'División';
                break;
            default:
                alert("❌ Operación no reconocida");
                return;
        }
    } catch (error) {
        alert("❌ Error en la operación: " + error.message);
        console.error("Error en switch:", error);
        return;
    }
    
    // Evaluar resultado con if/else para clasificar
    let clasificacion;
    
    if (resultado < 0) {
        clasificacion = "NEGATIVO";
    } else if (resultado === 0) {
        clasificacion = "CERO";
    } else if (resultado < 10) {
        clasificacion = "PEQUEÑO (menor a 10)";
    } else if (resultado < 100) {
        clasificacion = "MEDIANO (entre 10 y 100)";
    } else if (resultado < 1000) {
        clasificacion = "GRANDE (entre 100 y 1000)";
    } else {
        clasificacion = "MUY GRANDE (mayor a 1000)";
    }
    
    console.log("📊 Clasificación del resultado:", clasificacion);
    
    // Crear mensaje detallado
    const mensaje = `
✅ CÁLCULO COMPLETADO

📐 ${nombreOperacion}
━━━━━━━━━━━━━━━━━
Número 1: ${numero1}
Operación: ${operacion}
Número 2: ${numero2}
Resultado: ${resultado}
Clasificación: ${clasificacion}
━━━━━━━━━━━━━━━━━
    `;
    
    // Mostrar en alert
    alert(mensaje);
    
    // Mostrar en consola con estilos
    console.log("%c" + mensaje, "color: #10b981; font-weight: bold; font-size: 12px;");
    console.table({
        'Número 1': numero1,
        'Operación': operacion,
        'Número 2': numero2,
        'Resultado': resultado,
        'Clasificación': clasificacion
    });
    
    // Mostrar en la interfaz
    const elementoResultado = document.getElementById('resultado-calculadora');
    const textoResultado = document.getElementById('resultado-calc-text');
    
    if (elementoResultado && textoResultado) {
        textoResultado.innerHTML = `
            <strong>${nombreOperacion}:</strong> ${numero1} ${operacion} ${numero2} = <span style="color: #10b981; font-weight: bold; font-size: 1.2em;">${resultado}</span><br>
            <small>Clasificación: ${clasificacion}</small>
        `;
        
        elementoResultado.classList.remove('d-none');
        elementoResultado.scrollIntoView({ behavior: 'smooth' });
    }
};

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 11: FUNCIONES DE EJERCICIOS - FOR, WHILE, MAP, FOREACH
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Muestra todos los ejercicios disponibles usando un bucle FOR
 * 
 * CONCEPTO DEMOSTRADO: Bucle FOR para iteración
 * - Recorre el array de ejercicios desde el índice 0 hasta length-1
 * - Accede a cada elemento mediante el índice
 * - Construye una tabla HTML con la información de cada ejercicio
 * 
 * @returns {void} Modifica el DOM y muestra alerta al usuario
 * @example mostrarTodosEjercicios(); // Muestra tabla de ejercicios
 */
const mostrarTodosEjercicios = () => {
    console.log("💪 === MOSTRANDO TODOS LOS EJERCICIOS CON FOR ===");
    
    let tabla = "<div class='alert alert-success'>";
    tabla += "<h6><i class='fas fa-dumbbell'></i> Listado Completo de Ejercicios</h6>";
    tabla += "<table class='table table-sm table-hover mt-3'>";
    tabla += "<thead><tr><th>#</th><th>Ejercicio</th><th>Tipo</th><th>Intensidad</th><th>Duración (min)</th><th>Calorías</th></tr></thead>";
    tabla += "<tbody>";
    
    // Usar FOR para recorrer el arreglo de ejercicios
    // FOR: itera desde i=0 hasta i < cantidad de ejercicios
    for (let i = 0; i < ejercicios.length; i++) {
        const ejercicio = ejercicios[i];
        console.log(`[FOR] Ejercicio ${i + 1}: ${ejercicio.nombre} - Tipo: ${ejercicio.tipo}`);
        
        tabla += `<tr>
            <td><strong>${ejercicio.id}</strong></td>
            <td>${ejercicio.nombre}</td>
            <td><span class="badge bg-info">${ejercicio.tipo}</span></td>
            <td><span class="badge bg-warning">${ejercicio.intensidad}</span></td>
            <td>${ejercicio.duracion}</td>
            <td><strong>${ejercicio.calorias}</strong></td>
        </tr>`;
    }
    
    tabla += "</tbody></table>";
    tabla += `<p class='mt-3'><strong>Total de ejercicios:</strong> ${ejercicios.length}</p>`;
    tabla += "</div>";
    
    // Insertar tabla en el DOM
    document.getElementById('resultado-ejercicios').innerHTML = tabla;
    
    console.log(`✓ Se mostraron ${ejercicios.length} ejercicios usando FOR`);
    console.table(ejercicios);
    
    alert(`✅ Se encontraron ${ejercicios.length} ejercicios. Ver en la tabla abajo.`);
};

/**
 * Filtra ejercicios por nivel de intensidad usando un bucle WHILE
 * 
 * CONCEPTO DEMOSTRADO: Bucle WHILE para iteración con condición
 * - Inicializa contador antes del bucle
 * - Itera mientras la condición sea verdadera
 * - Incrementa manualmente el contador dentro del bucle
 * - Acumula resultados en un nuevo array
 * 
 * @returns {void} Modifica el DOM con tabla filtrada y muestra alerta
 * @example filtrarEjerciciosPorIntensidad(); // Pide intensidad por prompt
 */
const filtrarEjerciciosPorIntensidad = () => {
    console.log("⚡ === FILTRANDO EJERCICIOS POR INTENSIDAD CON WHILE ===");
    
    const intensidad = prompt("📊 Elige intensidad a filtrar:\n- Baja\n- Media\n- Alta");
    
    if (intensidad === null) {
        console.warn("⚠️ Usuario canceló el filtrado");
        return;
    }
    
    const intensidadFormato = intensidad.charAt(0).toUpperCase() + intensidad.slice(1).toLowerCase();
    
    // Array para almacenar resultados del filtro
    let ejerciciosFiltrados = [];
    let i = 0;
    
    // Usar WHILE para recorrer y filtrar el arreglo
    console.log(`Usando WHILE para filtrar por intensidad: "${intensidadFormato}"`);
    while (i < ejercicios.length) {
        if (ejercicios[i].intensidad === intensidadFormato) {
            console.log(`[WHILE] ✓ Ejercicio encontrado: ${ejercicios[i].nombre}`);
            ejerciciosFiltrados.push(ejercicios[i]);
        } else {
            console.log(`[WHILE] ✗ ${ejercicios[i].nombre} no coincide (${ejercicios[i].intensidad})`);
        }
        i++;
    }
    
    // Mostrar resultados
    if (ejerciciosFiltrados.length === 0) {
        alert(`❌ No se encontraron ejercicios con intensidad "${intensidadFormato}"`);
        console.warn("No hay resultados para este filtro");
        document.getElementById('resultado-ejercicios').innerHTML = 
            `<div class='alert alert-warning'>No se encontraron ejercicios con intensidad "${intensidadFormato}"</div>`;
        return;
    }
    
    let tabla = "<div class='alert alert-info'>";
    tabla += `<h6><i class='fas fa-filter'></i> Ejercicios de Intensidad: <strong>${intensidadFormato}</strong></h6>`;
    tabla += "<table class='table table-sm table-hover mt-3'>";
    tabla += "<thead><tr><th>Ejercicio</th><th>Tipo</th><th>Duración (min)</th><th>Calorías</th></tr></thead>";
    tabla += "<tbody>";
    
    // Recorrer resultados filtrados con FOR (para mostrar)
    for (let j = 0; j < ejerciciosFiltrados.length; j++) {
        const ej = ejerciciosFiltrados[j];
        tabla += `<tr>
            <td><strong>${ej.nombre}</strong></td>
            <td><span class="badge bg-info">${ej.tipo}</span></td>
            <td>${ej.duracion}</td>
            <td>${ej.calorias}</td>
        </tr>`;
    }
    
    tabla += "</tbody></table>";
    tabla += `<p class='mt-3'><strong>Ejercicios encontrados:</strong> ${ejerciciosFiltrados.length}</p>`;
    tabla += "</div>";
    
    document.getElementById('resultado-ejercicios').innerHTML = tabla;
    
    console.log(`✓ Filtrado completado. Resultados encontrados: ${ejerciciosFiltrados.length}`);
    console.table(ejerciciosFiltrados);
    
    alert(`✅ Se encontraron ${ejerciciosFiltrados.length} ejercicios con intensidad "${intensidadFormato}".`);
};

/**
 * Filtra ejercicios por tipo (Cardio, Fuerza, Flexibilidad)
 * 
 * CONCEPTO DEMOSTRADO: Bucle FOR con filtrado manual
 * - Itera con FOR sobre el array de ejercicios
 * - Aplica condición para filtrar elementos
 * - Acumula resultados en nuevo array
 * - Calcula suma de calorías (reduce implícito)
 * 
 * @returns {void} Modifica el DOM y muestra tabla filtrada
 * @example filtrarEjerciciosPorTipo(); // Pide tipo por prompt
 */
const filtrarEjerciciosPorTipo = () => {
    console.log("🏋️ === FILTRANDO EJERCICIOS POR TIPO ===");
    
    const tipo = prompt("🎯 Elige tipo de ejercicio:\n- Cardio\n- Fuerza\n- Flexibilidad");
    
    if (tipo === null) {
        console.warn("⚠️ Usuario canceló el filtrado");
        return;
    }
    
    const tipoFormato = tipo.charAt(0).toUpperCase() + tipo.slice(1).toLowerCase();
    
    console.log(`Filtrando ejercicios por tipo: "${tipoFormato}"`);
    
    // Array para acumular resultados
    const ejerciciosFiltrados = [];
    
    for (let idx = 0; idx < ejercicios.length; idx++) {
        // Evaluar condición para filtrar
        if (ejercicios[idx].tipo === tipoFormato) {
            console.log(`[FILTRO] ✓ ${ejercicios[idx].nombre} coincide con tipo "${tipoFormato}"`);
            ejerciciosFiltrados.push(ejercicios[idx]);
        }
    }
    
    // Mostrar resultados
    if (ejerciciosFiltrados.length === 0) {
        alert(`❌ No se encontraron ejercicios de tipo "${tipoFormato}"`);
        console.warn(`No hay ejercicios de tipo "${tipoFormato}"`);
        document.getElementById('resultado-ejercicios').innerHTML = 
            `<div class='alert alert-warning'>No se encontraron ejercicios de tipo "${tipoFormato}"</div>`;
        return;
    }
    
    // Calcular calorías totales con FOR
    let caloriasTotal = 0;
    for (let k = 0; k < ejerciciosFiltrados.length; k++) {
        caloriasTotal += ejerciciosFiltrados[k].calorias;
    }
    
    let tabla = "<div class='alert alert-primary'>";
    tabla += `<h6><i class='fas fa-search'></i> Ejercicios de Tipo: <strong>${tipoFormato}</strong></h6>`;
    tabla += "<table class='table table-sm table-hover mt-3'>";
    tabla += "<thead><tr><th>Ejercicio</th><th>Intensidad</th><th>Duración (min)</th><th>Calorías</th></tr></thead>";
    tabla += "<tbody>";
    
    for (let m = 0; m < ejerciciosFiltrados.length; m++) {
        const ej = ejerciciosFiltrados[m];
        const colorIntensidad = ej.intensidad === 'Alta' ? 'danger' : 
                               ej.intensidad === 'Media' ? 'warning' : 'success';
        tabla += `<tr>
            <td><strong>${ej.nombre}</strong></td>
            <td><span class="badge bg-${colorIntensidad}">${ej.intensidad}</span></td>
            <td>${ej.duracion}</td>
            <td>${ej.calorias}</td>
        </tr>`;
    }
    
    tabla += "</tbody></table>";
    tabla += `<p class='mt-3'>
        <strong>Ejercicios encontrados:</strong> ${ejerciciosFiltrados.length}<br>
        <strong>Calorías totales promedio:</strong> ${(caloriasTotal / ejerciciosFiltrados.length).toFixed(1)}
    </p>`;
    tabla += "</div>";
    
    document.getElementById('resultado-ejercicios').innerHTML = tabla;
    
    console.log(`✓ Filtrado completado. Total: ${ejerciciosFiltrados.length} ejercicios de tipo "${tipoFormato}"`);
    console.log(`📊 Calorías totales: ${caloriasTotal}`);
    console.table(ejerciciosFiltrados);
    
    alert(`✅ Se encontraron ${ejerciciosFiltrados.length} ejercicios de tipo "${tipoFormato}".
Calorías totales: ${caloriasTotal}`);
};

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 12: FUNCIONES MATEMÁTICAS INDIVIDUALES
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Suma dos números
 * 
 * CONCEPTO: Función simple que demuestra parámetros y retorno
 * @param {number} a - Primer número a sumar
 * @param {number} b - Segundo número a sumar
 * @returns {number} La suma de a + b
 */
const sumar = (a, b) => {
    console.log(`➕ Sumando: ${a} + ${b}`);
    return a + b;
};

/**
 * Resta dos números
 * @param {number} a - Minuendo
 * @param {number} b - Sustraendo
 * @returns {number} La resta de a - b
 */
const restar = (a, b) => {
    console.log(`➖ Restando: ${a} - ${b}`);
    return a - b;
};

/**
 * Multiplica dos números
 * @param {number} a - Primer factor
 * @param {number} b - Segundo factor
 * @returns {number} El producto de a * b
 */
const multiplicar = (a, b) => {
    console.log(`✕ Multiplicando: ${a} * ${b}`);
    return a * b;
};

/**
 * Divide dos números con validación de división por cero
 * 
 * @param {number} a - Dividendo
 * @param {number} b - Divisor (no puede ser 0)
 * @returns {number} El cociente de a / b
 * @throws {Error} Si b es 0: "No se puede dividir entre cero"
 */
const dividir = (a, b) => {
    if (b === 0) {
        console.error("❌ Error: División por cero");
        throw new Error("No se puede dividir entre cero");
    }
    console.log(`÷ Dividiendo: ${a} / ${b}`);
    return a / b;
};

/**
 * Realiza una operación matemática usando parámetros y switch statement
 * 
 * CONCEPTO: Función con parámetros y estructura switch
 * - Recibe operación como string
 * - Usa switch para seleccionar función
 * - Demuestra control de flujo
 * 
 * @param {number} num1 - Primer operando
 * @param {number} num2 - Segundo operando
 * @param {string} operacion - Tipo de operación ('+', '-', '*', '/', 'suma', etc.)
 * @returns {number} Resultado de la operación
 * @throws {Error} Si la operación no es válida
 */
const realizarOperacion = (num1, num2, operacion) => {
    console.log(`🔧 Realizando operación: ${operacion}(${num1}, ${num2})`);
    
    let resultado;
    switch (operacion) {
        case 'suma':
        case '+':
            resultado = sumar(num1, num2);
            break;
        case 'resta':
        case '-':
            resultado = restar(num1, num2);
            break;
        case 'multiplicacion':
        case '*':
            resultado = multiplicar(num1, num2);
            break;
        case 'division':
        case '/':
            resultado = dividir(num1, num2);
            break;
        default:
            throw new Error("Operación no válida");
    }
    return resultado;
};

/**
 * Verifica si un número es positivo
 * @param {number} num - Número a verificar
 * @returns {boolean} true si es positivo, false en caso contrario
 */
const verificarSigno = (num) => num > 0;

/**
 * Verifica si un número es par
 * @param {number} num - Número a verificar
 * @returns {boolean} true si es par (divisible por 2), false si es impar
 */
const verificarParidad = (num) => num % 2 === 0;

/**
 * Verifica si un número es entero
 * @param {number} num - Número a verificar
 * @returns {boolean} true si es entero, false si es decimal
 */
const verificarTipo = (num) => Number.isInteger(num);

/**
 * Analiza un resultado llamando funciones anidadas
 * 
 * CONCEPTO: Funciones llamando otras funciones (nested function calls)
 * - Demuestra composición de funciones
 * - Cada función auxiliar realiza una verificación
 * - Agrega los resultados en un objeto
 * 
 * @param {number} resultado - Número a analizar
 * @returns {Object} Objeto con propiedades: valor, signo, paridad, tipo
 * @example 
 * const analisis = analizarResultado(15);
 * // Retorna: { valor: 15, signo: "Positivo", paridad: "Impar", tipo: "Entero" }
 */
const analizarResultado = (resultado) => {
    console.log(`📊 Analizando resultado: ${resultado}`);
    
    // Llamar funciones dentro de otra función (nested calls)
    const esPositivo = verificarSigno(resultado);
    const esPar = verificarParidad(resultado);
    const esEntero = verificarTipo(resultado);
    
    return {
        valor: resultado,
        signo: esPositivo ? "Positivo" : "Negativo o cero",
        paridad: esPar ? "Par" : "Impar",
        tipo: esEntero ? "Entero" : "Decimal"
    };
};

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 13: OBJETO CALCULADORA CON MÉTODOS Y PROPIEDADES
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Objeto Calculadora con métodos para realizar operaciones y mantener historial
 * 
 * CONCEPTO: Objeto con propiedades y métodos (object-oriented programming)
 * - Propiedades: almacenan datos del objeto
 * - Métodos: funciones que operan sobre el objeto
 * - this: referencia a las propiedades del objeto
 * - Historial: array de operaciones realizadas
 * 
 * @property {string} nombre - Nombre de la calculadora
 * @property {string} version - Versión del software
 * @property {Array} historial - Registro de operaciones realizadas
 * @property {number} totalOperaciones - Contador de operaciones
 */
const calculadora = {
    // ═══ PROPIEDADES DEL OBJETO ═══
    nombre: "Calculadora Avanzada",
    version: "2.0",
    historial: [],
    totalOperaciones: 0,
    
    // ═══ MÉTODOS DEL OBJETO ═══
    
    /**
     * Suma dos números y registra la operación
     * @param {number} a - Primer número
     * @param {number} b - Segundo número
     * @returns {number} Resultado de la suma
     */
    sumar: function(a, b) {
        const resultado = sumar(a, b);
        this.registrarOperacion('suma', a, b, resultado);
        return resultado;
    },
    
    /**
     * Resta dos números y registra la operación
     * @param {number} a - Minuendo
     * @param {number} b - Sustraendo
     * @returns {number} Resultado de la resta
     */
    restar: function(a, b) {
        const resultado = restar(a, b);
        this.registrarOperacion('resta', a, b, resultado);
        return resultado;
    },
    
    /**
     * Multiplica dos números y registra la operación
     * @param {number} a - Primer factor
     * @param {number} b - Segundo factor
     * @returns {number} Resultado de la multiplicación
     */
    multiplicar: function(a, b) {
        const resultado = multiplicar(a, b);
        this.registrarOperacion('multiplicación', a, b, resultado);
        return resultado;
    },
    
    /**
     * Divide dos números y registra la operación
     * @param {number} a - Dividendo
     * @param {number} b - Divisor
     * @returns {number} Resultado de la división
     */
    dividir: function(a, b) {
        const resultado = dividir(a, b);
        this.registrarOperacion('división', a, b, resultado);
        return resultado;
    },
    
    /**
     * Registra una operación en el historial
     * @param {string} tipo - Tipo de operación
     * @param {number} num1 - Primer operando
     * @param {number} num2 - Segundo operando
     * @param {number} resultado - Resultado de la operación
     */
    registrarOperacion: function(tipo, num1, num2, resultado) {
        console.log(`📝 Registrando operación en historial: ${tipo}`);
        this.historial.push({
            tipo: tipo,
            numero1: num1,
            numero2: num2,
            resultado: resultado,
            fecha: new Date().toLocaleTimeString()
        });
        this.totalOperaciones++;
    },
    
    /**
     * Obtiene el array del historial de operaciones
     * @returns {Array} Array de operaciones registradas
     */
    obtenerHistorial: function() {
        console.log(`📋 Obteniendo historial de ${this.totalOperaciones} operaciones`);
        return this.historial;
    },
    
    /**
     * Limpia el historial de operaciones
     * @returns {void}
     */
    limpiarHistorial: function() {
        console.log("🧹 Limpiando historial");
        this.historial = [];
        this.totalOperaciones = 0;
    },
    
    /**
     * Muestra información sobre la calculadora
     * @returns {string} Nombre y versión
     */
    mostrarInfo: function() {
        console.log(`%c${this.nombre} v${this.version}`, "color: #667eea; font-weight: bold;");
        console.log(`Total de operaciones realizadas: ${this.totalOperaciones}`);
        return `${this.nombre} v${this.version}`;
    }
};

/**
 * Muestra el historial de operaciones de la calculadora
 * 
 * CONCEPTO: Uso de forEach() para iterar sobre array
 * - forEach(): método de array que ejecuta función para cada elemento
 * - Acceso a propiedades del objeto con forEach
 * - Construcción de tabla HTML dinámicamente
 * 
 * @returns {void} Modifica DOM e inserta tabla de historial
 */
const mostrarHistorialCalculadora = () => {
    console.log("📜 === MOSTRANDO HISTORIAL DE CALCULADORA ===");
    
    if (calculadora.historial.length === 0) {
        alert("❌ El historial está vacío. Realiza operaciones primero.");
        console.warn("Historial vacío");
        return;
    }
    
    let contenido = "<div class='alert alert-success'>";
    contenido += `<h6><i class='fas fa-history'></i> Historial de ${calculadora.totalOperaciones} Operaciones</h6>`;
    contenido += "<table class='table table-sm table-hover mt-3'>";
    contenido += "<thead><tr><th>Tipo</th><th>Números</th><th>Resultado</th><th>Hora</th></tr></thead>";
    contenido += "<tbody>";
    
    // Usar forEach para recorrer el historial - CONCEPTO: forEach() en arrays
    // forEach: itera sobre cada elemento sin crear nuevo array
    // Parámetro (operacion, index): el elemento actual y su índice
    calculadora.historial.forEach((operacion, index) => {
        console.log(`[forEach] Operación ${index + 1}: ${operacion.tipo}`);
        contenido += `<tr>
            <td><strong>${operacion.tipo}</strong></td>
            <td>${operacion.numero1} ${operacion.tipo.includes('suma') ? '+' : 
                operacion.tipo.includes('resta') ? '-' : 
                operacion.tipo.includes('multiplicación') ? '×' : '÷'} ${operacion.numero2}</td>
            <td><span class="badge bg-primary">${operacion.resultado.toFixed(2)}</span></td>
            <td>${operacion.fecha}</td>
        </tr>`;
    });
    
    contenido += "</tbody></table></div>";
    document.getElementById('resultado-ejercicios').innerHTML = contenido;
    
    console.table(calculadora.historial);
    alert(`✅ Historial con ${calculadora.totalOperaciones} operaciones. Ver tabla abajo.`);
};

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 14: FUNCIONES CON MÉTODOS AVANZADOS (MAP, FOREACH)
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Usa map() para transformar el array de ejercicios
 * 
 * CONCEPTO DEMOSTRADO: Método map()
 * - map(): crea nuevo array transformando cada elemento
 * - Parámetro (elemento, índice): acceso al elemento y su posición
 * - No modifica el array original
 * - Retorna nuevo array con misma cantidad de elementos
 * 
 * @returns {void} Muestra array transformado en consola
 */
const obtenerEjerciciosSimplificados = () => {
    console.log("🗺️ === USANDO MAP() PARA TRANSFORMAR ARREGLO ===");
    
    // Usar map() para crear nuevo arreglo transformado
    // map(callback): ejecuta la función para cada elemento
    const ejerciciosSimples = ejercicios.map((ejercicio, index) => {
        console.log(`[MAP] ${index + 1}. Transformando: ${ejercicio.nombre}`);
        return {
            id: ejercicio.id,
            nombre: ejercicio.nombre,
            info: `${ejercicio.tipo} (${ejercicio.intensidad})`,
            recomendacion: ejercicio.calorias > 200 ? "Alta efectividad" : "Moderada efectividad"
        };
    });
    
    console.log(`✓ Se transformaron ${ejerciciosSimples.length} ejercicios`);
    console.table(ejerciciosSimples);
    
    return ejerciciosSimples;
};

/**
 * Procesa ejercicios usando forEach()
 * 
 * CONCEPTO DEMOSTRADO: forEach() para procesamiento
 * - forEach(): itera sin crear nuevo array
 * - Útil para efectos secundarios (side effects)
 * - Acumula valores en variables externas
 * - Procesa y modifica HTML durante iteración
 * 
 * @returns {void} Actualiza DOM con información procesada
 */
const procesarEjerciciosConForEach = () => {
    console.log("🔄 === USANDO FOREACH() PARA PROCESAR ARREGLO ===");
    
    let contenido = "<div class='alert alert-warning'>";
    contenido += "<h6><i class='fas fa-dumbbell'></i> Procesamiento de Ejercicios con forEach()</h6>";
    contenido += "<ul class='mt-3'>";
    
    let totalCalorias = 0;
    let contadorIntensidadAlta = 0;
    
    // Usar forEach() para iterar y procesar
    // forEach: no retorna nuevo array, solo ejecuta función para cada elemento
    ejercicios.forEach((ejercicio, indice) => {
        console.log(`[forEach] ${indice + 1}. Procesando: ${ejercicio.nombre}`);
        
        totalCalorias += ejercicio.calorias;
        if (ejercicio.intensidad === 'Alta') {
            contadorIntensidadAlta++;
        }
        
        const icono = ejercicio.intensidad === 'Alta' ? '🔴' : 
                     ejercicio.intensidad === 'Media' ? '🟡' : '🟢';
        
        contenido += `<li>${icono} <strong>${ejercicio.nombre}</strong> - ${ejercicio.tipo} (${ejercicio.duracion} min)</li>`;
    });
    
    contenido += "</ul>";
    contenido += `<p class='mt-3'>
        <strong>Total de calorías:</strong> ${totalCalorias}<br>
        <strong>Promedio de calorías:</strong> ${(totalCalorias / ejercicios.length).toFixed(1)}<br>
        <strong>Ejercicios de intensidad alta:</strong> ${contadorIntensidadAlta}
    </p>`;
    contenido += "</div>";
    
    document.getElementById('resultado-ejercicios').innerHTML = contenido;
    
    console.log(`✓ forEach() completó el procesamiento de ${ejercicios.length} ejercicios`);
    alert(`✅ Se procesaron ${ejercicios.length} ejercicios con forEach(). Ver tabla abajo.`);
};

/**
 * Análisis avanzado usando map() + forEach()
 * 
 * CONCEPTO DEMOSTRADO: Combinación de map() y forEach()
 * - map(): enriquece datos añadiendo nuevas propiedades
 * - forEach(): procesa datos enriquecidos
 * - Spread operator (...): copia propiedades existentes
 * - Cálculos de eficiencia: calorias / duración
 * 
 * @returns {void} Muestra análisis en tabla HTML
 */
const analisisAvanzadoEjercicios = () => {
    console.log("📊 === ANÁLISIS AVANZADO: MAP + FOREACH ===");
    
    // Primero usar map() para enriquecer datos
    // map(): transforma cada elemento añadiendo nuevas propiedades
    const ejerciciosEnriquecidos = ejercicios.map((ej, idx) => ({
        ...ej,  // Spread operator: copia todas las propiedades de ej
        indice: idx + 1,
        eficiencia: (ej.calorias / ej.duracion).toFixed(2),
        dificultad: ej.intensidad === 'Alta' ? 3 : ej.intensidad === 'Media' ? 2 : 1
    }));
    
    console.log("✓ Datos enriquecidos con map()");
    
    // Luego usar forEach() para procesar
    let contenido = "<div class='alert alert-info'>";
    contenido += "<h6><i class='fas fa-chart-bar'></i> Análisis Avanzado: Eficiencia de Ejercicios</h6>";
    contenido += "<table class='table table-sm mt-3'>";
    contenido += "<thead><tr><th>#</th><th>Ejercicio</th><th>Cal/min</th><th>Intensidad</th><th>Rendimiento</th></tr></thead>";
    contenido += "<tbody>";
    
    let mejorRendimiento = 0;
    let ejercicioMejor = null;
    
    ejerciciosEnriquecidos.forEach(ej => {
        console.log(`[forEach] Analizando: ${ej.nombre} - Eficiencia: ${ej.eficiencia} cal/min`);
        
        const rendimiento = ej.eficiencia > 20 ? "⭐⭐⭐" : 
                           ej.eficiencia > 10 ? "⭐⭐" : "⭐";
        
        if (parseFloat(ej.eficiencia) > mejorRendimiento) {
            mejorRendimiento = parseFloat(ej.eficiencia);
            ejercicioMejor = ej.nombre;
        }
        
        contenido += `<tr>
            <td>${ej.indice}</td>
            <td><strong>${ej.nombre}</strong></td>
            <td>${ej.eficiencia}</td>
            <td><span class="badge bg-${ej.intensidad === 'Alta' ? 'danger' : 
                                        ej.intensidad === 'Media' ? 'warning' : 'success'}">${ej.intensidad}</span></td>
            <td>${rendimiento}</td>
        </tr>`;
    });
    
    contenido += "</tbody></table>";
    contenido += `<p class='mt-3'><strong>🏆 Mejor rendimiento:</strong> ${ejercicioMejor} (${mejorRendimiento.toFixed(2)} cal/min)</p>`;
    contenido += "</div>";
    
    document.getElementById('resultado-ejercicios').innerHTML = contenido;
    
    console.log(`✓ Análisis completado. Mejor ejercicio: ${ejercicioMejor}`);
    alert(`✅ Análisis completado. Mejor ejercicio: ${ejercicioMejor}`);
};

/**
 * Calcula estadísticas de ejercicios usando map() y reduce()
 * 
 * CONCEPTO DEMOSTRADO: map() + reduce() para cálculos
 * - map(): extrae propiedad específica (calorías)
 * - reduce(): acumula suma total con callback
 * - Math.max/min: encuentra valores extremos
 * - Spread operator (...): expande array como argumentos
 * 
 * @returns {void} Muestra tarjetas estadísticas en el DOM
 */
const calcularEstadisticasEjercicios = () => {
    console.log("📈 === CALCULANDO ESTADÍSTICAS CON MAP ===");
    
    // Usar map() para extraer solo calorías
    // map(): transforma array [ej1, ej2, ...] en [calorias1, calorias2, ...]
    const calorias = ejercicios.map(ej => ej.calorias);
    console.log("Array de calorías:", calorias);
    
    // Calcular estadísticas usando reduce()
    // reduce(): acumula valores en un total
    const totalCalorias = calorias.reduce((sum, cal) => sum + cal, 0);
    const promedioCalorias = totalCalorias / calorias.length;
    const maxCalorias = Math.max(...calorias);  // Spread operator: expande array
    const minCalorias = Math.min(...calorias);
    
    console.log(`✓ Total: ${totalCalorias}, Promedio: ${promedioCalorias.toFixed(1)}, Max: ${maxCalorias}, Min: ${minCalorias}`);
    
    let contenido = "<div class='alert alert-primary'>";
    contenido += "<h6><i class='fas fa-calculator'></i> Estadísticas de Calorías</h6>";
    contenido += `<div class='row mt-3'>
        <div class='col-md-3 text-center'>
            <h5>${totalCalorias}</h5>
            <small>Total</small>
        </div>
        <div class='col-md-3 text-center'>
            <h5>${promedioCalorias.toFixed(1)}</h5>
            <small>Promedio</small>
        </div>
        <div class='col-md-3 text-center'>
            <h5>${maxCalorias}</h5>
            <small>Máximo</small>
        </div>
        <div class='col-md-3 text-center'>
            <h5>${minCalorias}</h5>
            <small>Mínimo</small>
        </div>
    </div>`;
    contenido += "</div>";
    
    document.getElementById('resultado-ejercicios').innerHTML = contenido;
    alert(`✅ Estadísticas calculadas: Total ${totalCalorias} cal`);
};

// ═══════════════════════════════════════════════════════════════════════════════
// SECCIÓN 15: INICIALIZACIÓN Y EVENT LISTENERS - DOMContentLoaded
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Evento DOMContentLoaded: Inicialización de la aplicación
 * 
 * Se ejecuta cuando el DOM está completamente cargado
 * Configura la interfaz inicial:
 * - Limpia consola
 * - Muestra información de bienvenida
 * - Carga datos del localStorage
 * - Muestra información sobre funcionalidades disponibles
 * - Inicializa tabla de pacientes
 * 
 * @event
 * @listens DOMContentLoaded
 */
document.addEventListener('DOMContentLoaded', () => {
    console.clear();
    console.log("%c╔════════════════════════════════════════╗", "color: #667eea; font-weight: bold; font-size: 12px;");
    console.log("%c║   GESTOR DE SALUD - IMC               ║", "color: #667eea; font-weight: bold; font-size: 12px;");
    console.log("%c║   Aplicación cargada correctamente    ║", "color: #667eea; font-weight: bold; font-size: 12px;");
    console.log("%c╚════════════════════════════════════════╝", "color: #667eea; font-weight: bold; font-size: 12px;");
    
    console.log("📊 Cargando datos del localStorage...");
    const pacientes = obtener();
    console.log(`%c✓ Se encontraron ${pacientes.length} paciente(s) registrado(s)`, "color: #10b981; font-weight: bold;");
    
    if (pacientes.length > 0) {
        console.table(pacientes.map(p => ({
            Nombre: p.nombre,
            Apellido: p.apellido,
            Peso: p.peso + " kg",
            Estatura: p.estatura + " m"
        })));
    }
    
    // Mostrar información de ejercicios disponibles
    console.log("%c💪 GESTOR DE EJERCICIOS DISPONIBLE", "color: #f59e0b; font-weight: bold;");
    console.log(`Total de ejercicios en base de datos: ${ejercicios.length}`);
    console.log("Tipos disponibles: Cardio, Fuerza, Flexibilidad");
    console.log("Intensidades disponibles: Baja, Media, Alta");
    
    // Mostrar información de calculadora
    console.log("%c🧮 CALCULADORA MATEMÁTICA CARGADA", "color: #10b981; font-weight: bold;");
    calculadora.mostrarInfo();
    
    console.log("%c💡 ATAJO: Presiona Ctrl+P para agregar un paciente usando prompt()", "color: #f59e0b; font-weight: bold;");
    console.log("%c🖱️ BOTONES: Usa el formulario o el atajo para registrar pacientes", "color: #f59e0b; font-weight: bold;");
    console.log("");
    
    datosTabla();
});
