"use strict"; // Activa el modo estricto para evitar errores 

/* 
    Archivo: script.js
    Autor: Borja Agüera García
    Proyecto: Hospital de Alta Resolución de Roquetas de Mar
    Módulo: DAM - LMSGI
    Fecha: 2025-2026
*/

// 2.1 Párrafo de bienvenida //
function crearParrafoBienvenida() {
    
    // Creamos un nuevo elemento <p>
    const parrafo = document.createElement("p");

    // Creamos un nodo de texto con el mensaje de bienvenida
    const texto = document.createTextNode("Bienvenido al Hospital de Alta Resolución de Roquetas de Mar. Tu salud es nuestra prioridad.");

    // Insertamos el texto dentro del párrafo
    parrafo.appendChild(texto);

    // Estilos dinámicos aplicados directamente al párrafo //
    parrafo.style.textAlign = "center";       
    parrafo.style.margin = "30px 100px";      
    parrafo.style.padding = "20px";           
    parrafo.style.backgroundColor = "#022a3d";
    parrafo.style.borderRadius = "20px";      
    parrafo.style.fontWeight = "bold";        

    // Seleccionamos las secciones de inicio y servicios del DOM
    const seccionInicio = document.getElementById("inicio");
    const seccionServicios = document.getElementById("servicios");

    // Insertamos el párrafo de bienvenida entre las secciones de inicio y servicios
    seccionInicio.parentNode.insertBefore(parrafo, seccionServicios);
}

// 2.2 Modificar título Horario y colores //
function modificarTituloHorario() {

    // Seleccionamos el <h2> dentro del contenedor con id "horario"
    const tituloHorario = document.querySelector("#horario h2");

    // Cambiamos el texto del título
    tituloHorario.textContent = "Horario de atención al público";

    /* Intercambio de colores */
    // Guardamos el color de texto original (si no tiene, usamos un color por defecto)
    const colorTextoOriginal = tituloHorario.style.color || "#022a3d";

    // Obtenemos el color de fondo actual 
    const colorFondoOriginal = window.getComputedStyle(tituloHorario).backgroundColor;

    // Aplicamos nuevos estilos al título
    tituloHorario.style.color = "#ffffff";            
    tituloHorario.style.backgroundColor = colorTextoOriginal; 
    tituloHorario.style.padding = "5px 40px";        
    tituloHorario.style.borderRadius = "15px";      
}

// 2.3 Eliminar último elemento de la lista al hacer clic //
function eliminarUltimoElementoLista() {
    // Seleccionamos la lista con clase "inicio-lista"
    const lista = document.querySelector(".inicio-lista");

    // Añadimos un evento click a toda la lista
    lista.addEventListener("click", function () {
        // Obtenemos todos los elementos <li> de la lista
        const elementos = lista.getElementsByTagName("li");

        // Si hay al menos un elemento, eliminamos el último
        if (elementos.length > 0) {
            lista.removeChild(elementos[elementos.length - 1]);
        }
    });
}

// Ejecución al cargar la página //
document.addEventListener("DOMContentLoaded", function () {
    crearParrafoBienvenida();      // Creamos y añadimos el párrafo de bienvenida
    modificarTituloHorario();       // Modificamos el título y estilos del horario
    eliminarUltimoElementoLista(); // Activamos la función de eliminar el último elemento de la lista
});