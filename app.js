// ========================================
// PASO 1: DECLARAR VARIABLES GLOBALES
// ========================================
// Array para almacenar la lista de amigos
let amigos = [];

// ========================================
// PASO 2: FUNCIÓN PARA AGREGAR AMIGOS
// ========================================
function agregarAmigo() {
    // PASO 2.1: Obtener el elemento input y su valor
    const inputNombre = document.getElementById('amigo');
    const nombre = inputNombre.value.trim(); // trim() elimina espacios en blanco al inicio y final
    
    // PASO 2.2: Validar que el campo no esté vacío
    if (nombre === '') {
        alert('Por favor, ingresa un nombre válido.');
        return; // Sale de la función si está vacío
    }
    
    // PASO 2.3: Verificar que el nombre no esté duplicado (opcional)
    if (amigos.includes(nombre)) {
        alert('Este nombre ya está en la lista.');
        inputNombre.value = '';
        return;
    }
    
    // PASO 2.4: Agregar el nombre al array de amigos
    amigos.push(nombre);
    
    // PASO 2.5: Limpiar el campo de entrada
    inputNombre.value = '';
    
    // PASO 2.6: Actualizar la lista visual en la página
    actualizarListaAmigos();
    
    // PASO 2.7: Limpiar resultado anterior si existe
    limpiarResultado();
}

// ========================================
// PASO 3: FUNCIÓN PARA ACTUALIZAR LA LISTA VISUAL
// ========================================
function actualizarListaAmigos() {
    // PASO 3.1: Obtener el elemento ul donde mostraremos los nombres
    const listaAmigos = document.getElementById('listaAmigos');
    
    // PASO 3.2: Limpiar la lista actual
    listaAmigos.innerHTML = '';
    
    // PASO 3.3: Crear un elemento <li> para cada amigo en el array
    amigos.forEach((amigo, indice) => {
        const itemLista = document.createElement('li');
        itemLista.textContent = `${indice + 1}. ${amigo}`;
        listaAmigos.appendChild(itemLista);
    });
}

// ========================================
// PASO 4: FUNCIÓN PARA SORTEAR AMIGO SECRETO
// ========================================
function sortearAmigo() {
    // PASO 4.1: Validar que haya al menos un amigo en la lista
    if (amigos.length === 0) {
        alert('No hay amigos en la lista. Agrega al menos un nombre.');
        return;
    }
    
    // PASO 4.2: Generar número aleatorio entre 0 y la cantidad de amigos
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    
    // PASO 4.3: Seleccionar el amigo ganador usando el índice aleatorio
    const amigoGanador = amigos[indiceAleatorio];
    
    // PASO 4.4: Mostrar el resultado en la página
    mostrarResultado(amigoGanador);
}

// ========================================
// PASO 5: FUNCIÓN PARA MOSTRAR EL RESULTADO
// ========================================
function mostrarResultado(nombreGanador) {
    // PASO 5.1: Obtener el elemento donde mostraremos el resultado
    const listaResultado = document.getElementById('resultado');
    
    // PASO 5.2: Limpiar resultado anterior
    listaResultado.innerHTML = '';
    
    // PASO 5.3: Crear elemento para mostrar el ganador
    const itemResultado = document.createElement('li');
    itemResultado.textContent = `🎉 El amigo secreto es: ${nombreGanador} 🎉`;
    
    // PASO 5.4: Agregar el resultado a la lista
    listaResultado.appendChild(itemResultado);
}

// ========================================
// PASO 6: FUNCIÓN AUXILIAR PARA LIMPIAR RESULTADO
// ========================================
function limpiarResultado() {
    const listaResultado = document.getElementById('resultado');
    listaResultado.innerHTML = '';
}

// ========================================
// PASO 7: FUNCIONALIDAD ADICIONAL - PRESIONAR ENTER
// ========================================
// Permitir agregar amigo presionando la tecla Enter
document.addEventListener('DOMContentLoaded', function() {
    const inputNombre = document.getElementById('amigo');
    
    inputNombre.addEventListener('keypress', function(evento) {
        if (evento.key === 'Enter') {
            agregarAmigo();
        }
    });
});

// ========================================
// EXPLICACIÓN DE CONCEPTOS CLAVE:
// ========================================
/*
1. Math.random(): Genera un número decimal aleatorio entre 0 y 1
2. Math.floor(): Redondea hacia abajo al entero más cercano
3. array.length: Obtiene la cantidad de elementos en el array
4. array.includes(): Verifica si un elemento existe en el array
5. array.push(): Agrega un elemento al final del array
6. trim(): Elimina espacios en blanco al inicio y final de un string
7. addEventListener(): Escucha eventos del DOM como click o keypress
8. createElement(): Crea un nuevo elemento HTML
9. appendChild(): Agrega un elemento hijo a otro elemento
10. innerHTML: Permite leer o modificar el contenido HTML de un elemento
*/