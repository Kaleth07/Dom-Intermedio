// EJERCICIO 1: Lista de tareas

const inputTarea = document.getElementById('inputTarea');
const btnAgregar = document.getElementById('btnAgregar');
const listaTareas = document.getElementById('listaTareas');
const mensajeVacio = document.getElementById('mensajeVacio');

function actualizarMensaje() {
    if (listaTareas.children.length === 0) {
        mensajeVacio.textContent = 'No hay tareas';
    } else {
        mensajeVacio.textContent = '';
    }
}

// --- función para guardar las tareas en localStorage ---
function guardarTareas() {
    const tareas = [];
    listaTareas.querySelectorAll('li span').forEach(span => {
        tareas.push(span.textContent);
    });
    localStorage.setItem('tareas', JSON.stringify(tareas)); 
}

function cargarTareas() {
    const tareasGuardadas = JSON.parse(localStorage.getItem('tareas')) || [];
    tareasGuardadas.forEach(t => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${t}</span>
            <button class="btn-eliminar">Eliminar</button>
        `;
        listaTareas.appendChild(li);
    });
    actualizarMensaje();
}

btnAgregar.addEventListener('click', () => {
    if (inputTarea.value.trim() !== '') {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${inputTarea.value}</span>
            <button class="btn-eliminar">Eliminar</button>
        `;
        listaTareas.appendChild(li);
        inputTarea.value = '';
        actualizarMensaje();
        guardarTareas(); // 
    }
});

listaTareas.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-eliminar')) {
        e.target.parentElement.remove();
        actualizarMensaje();
        guardarTareas(); 
    }
});

cargarTareas();

// EJERCICIO 2: Cambiador de tema

const btnTema = document.getElementById('btnTema');

// --- al cargar la página, revisa si estaba activado ---
if (localStorage.getItem('tema') === 'oscuro') {
    document.body.classList.add('dark-mode');
}

// --- evento: cambiar tema ---
btnTema.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    // guarda el estado en localStorage
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('tema', 'oscuro');
    } else {
        localStorage.setItem('tema', 'claro');
    }
});


// EJERCICIO 3: Galería con ampliación

const imagenes = document.querySelectorAll('.galeria img');
const imagenGrande = document.getElementById('imagenGrande');

imagenes.forEach(img => {
    img.addEventListener('click', () => {
        imagenGrande.innerHTML = `
            <img src="${img.src}" alt="${img.alt}">
            <button id="btnCerrar">Cerrar</button>
        `;
        
        document.getElementById('btnCerrar').addEventListener('click', () => {
            imagenGrande.innerHTML = '';
        });
    });
});

// EJERCICIO 4: Reloj digital

const reloj = document.getElementById('reloj');

function actualizarReloj() {
    const ahora = new Date();
    const horas = String(ahora.getHours()).padStart(2, '0');
    const minutos = String(ahora.getMinutes()).padStart(2, '0');
    const segundos = String(ahora.getSeconds()).padStart(2, '0');
    
    reloj.textContent = `${horas}:${minutos}:${segundos}`;
    
    const hora = ahora.getHours();
    if (hora >= 6 && hora < 12) {
        reloj.style.color = '#ffa500';
    } else if (hora >= 12 && hora < 18) {
        reloj.style.color = '#ff6347';
    } else {
        reloj.style.color = '#4169e1';
    }
}

setInterval(actualizarReloj, 1000);
actualizarReloj();

// EJERCICIO 5: Juego de clic rápido

const btnIniciar = document.getElementById('btnIniciar');
const objetivo = document.getElementById('objetivo');
const puntos = document.getElementById('puntos');
const tiempo = document.getElementById('tiempo');
const areaJuego = document.getElementById('areaJuego');

let puntaje = 0;
let tiempoRestante = 30;
let juegoActivo = false;
let intervaloTiempo;

function moverObjetivo() {
    const maxX = areaJuego.offsetWidth - objetivo.offsetWidth;
    const maxY = areaJuego.offsetHeight - objetivo.offsetHeight;
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    
    objetivo.style.left = x + 'px';
    objetivo.style.top = y + 'px';
}

btnIniciar.addEventListener('click', () => {
    if (!juegoActivo) {
        juegoActivo = true;
        puntaje = 0;
        tiempoRestante = 30;
        puntos.textContent = puntaje;
        tiempo.textContent = tiempoRestante;
        objetivo.style.display = 'block';
        btnIniciar.disabled = true;
        moverObjetivo();
        
        intervaloTiempo = setInterval(() => {
            tiempoRestante--;
            tiempo.textContent = tiempoRestante;
            
            if (tiempoRestante <= 0) {
                clearInterval(intervaloTiempo);
                objetivo.style.display = 'none';
                juegoActivo = false;
                btnIniciar.disabled = false;
                alert(`¡Juego terminado! Puntos: ${puntaje}`);
            }
        }, 1000);
    }
});

objetivo.addEventListener('click', () => {
    if (juegoActivo) {
        puntaje++;
        puntos.textContent = puntaje;
        moverObjetivo();
    }
});

// EJERCICIO 6: Quiz interactivo

const preguntas = [
    {
        pregunta: '¿Cuál es la capital de Francia?',
        opciones: ['Madrid', 'París', 'Roma', 'Berlín'],
        correcta: 1
    },
    {
        pregunta: '¿Cuánto es 2 + 2?',
        opciones: ['3', '4', '5', '6'],
        correcta: 1
    },
    {
        pregunta: '¿Qué lenguaje se usa para estilizar páginas web?',
        opciones: ['HTML', 'CSS', 'JavaScript', 'Python'],
        correcta: 1
    }
];

let preguntaActual = 0;
const preguntaElement = document.getElementById('pregunta');
const opcionesElement = document.getElementById('opciones');
const resultadoElement = document.getElementById('resultado');

function mostrarPregunta() {
    const p = preguntas[preguntaActual];
    preguntaElement.textContent = `Pregunta ${preguntaActual + 1}: ${p.pregunta}`;
    opcionesElement.innerHTML = '';
    
    p.opciones.forEach((opcion, index) => {
        const btn = document.createElement('button');
        btn.textContent = opcion;
        btn.addEventListener('click', () => verificarRespuesta(index));
        opcionesElement.appendChild(btn);
    });
}

function verificarRespuesta(indice) {
    if (indice === preguntas[preguntaActual].correcta) {
        resultadoElement.textContent = '¡Correcto!';
        resultadoElement.style.color = 'green';
    } else {
        resultadoElement.textContent = 'Incorrecto';
        resultadoElement.style.color = 'red';
    }
    
    setTimeout(() => {
        preguntaActual++;
        if (preguntaActual < preguntas.length) {
            mostrarPregunta();
            resultadoElement.textContent = '';
        } else {
            preguntaElement.textContent = '¡Quiz completado!';
            opcionesElement.innerHTML = '';
            resultadoElement.textContent = '';
        }
    }, 1500);
}

mostrarPregunta();

// EJERCICIO 7: Formulario con validación

const formulario = document.getElementById('formulario');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const password = document.getElementById('password');

function validarCampo(campo, validacion, mensaje) {
    const error = document.getElementById(`error${campo.id.charAt(0).toUpperCase() + campo.id.slice(1)}`);
    
    if (validacion) {
        campo.classList.remove('invalido');
        campo.classList.add('valido');
        error.textContent = '';
        return true;
    } else {
        campo.classList.remove('valido');
        campo.classList.add('invalido');
        error.textContent = mensaje;
        return false;
    }
}

formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nombreValido = validarCampo(nombre, nombre.value.trim() !== '', 'El nombre no puede estar vacío');
    const correoValido = validarCampo(correo, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value), 'Correo inválido');
    const passwordValido = validarCampo(password, password.value.length >= 8, 'La contraseña debe tener al menos 8 caracteres');
    
    if (nombreValido && correoValido && passwordValido) {
        alert('Formulario enviado correctamente');
        formulario.reset();
        nombre.classList.remove('valido');
        correo.classList.remove('valido');
        password.classList.remove('valido');
    }
});

// EJERCICIO 8: Calculadora simple

const display = document.getElementById('display');
const botones = document.querySelectorAll('.botones button');

let operacion = '';

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const valor = boton.textContent;
        
        if (boton.classList.contains('numero') || boton.classList.contains('operador')) {
            operacion += valor;
            display.value = operacion;
        } else if (boton.classList.contains('igual')) {
            try {
                operacion = eval(operacion).toString();
                display.value = operacion;
            } catch {
                display.value = 'Error';
                operacion = '';
            }
        } else if (boton.classList.contains('limpiar')) {
            operacion = '';
            display.value = '';
        }
    });
});

// EJERCICIO 9: Texto mágico

const inputMagico = document.getElementById('inputMagico');
const textoMagico = document.getElementById('textoMagico');

inputMagico.addEventListener('input', () => {
    const texto = inputMagico.value;
    let resultado = '';
    
    for (let char of texto) {
        if (/[aeiouAEIOU]/.test(char)) {
            resultado += `<span style="color: black; font-weight: bold;">${char.toUpperCase()}</span>`;
        } else if (/[0-9]/.test(char)) {
            resultado += `<span style="color: blue;">${char}</span>`;
        } else {
            resultado += char.toLowerCase();
        }
    }
    
    textoMagico.innerHTML = resultado;
});

// EJERCICIO 10: Menú desplegable

const menuPrincipal = document.querySelectorAll('.menu-principal');

menuPrincipal.forEach(boton => {
    boton.addEventListener('click', () => {
        const submenu = boton.nextElementSibling;
        const todosSubmenus = document.querySelectorAll('.submenu');
        
        todosSubmenus.forEach(s => {
            if (s !== submenu) {
                s.classList.remove('activo');
            }
        });
        
        submenu.classList.toggle('activo');
    });
});