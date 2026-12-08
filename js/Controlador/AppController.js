
/*
================================================================================
  PROYECTO: oUrFit - Tu perchero digital (Curso 26/27)
  AUTOR: Adrián Gutiérrez González
  ARCHIVO: js/Controlador/AppController.js

  DESCRIPCIÓN Y PROPÓSITO:
  Controlador principal de la PWA.
  Se encarga de mostrar las distintas pantallas de la aplicación
  y gestionar la navegación mediante botones.
================================================================================
*/

// --- IMPORTACIÓN DE LOS MÓDULOS DE VISTAS ---
import { SplashScreen } from '../Vista/SplashScreen.js';
import { MainScreen } from '../Vista/MainScreen.js';
import { ArmarioScreen } from '../Vista/ArmarioScreen.js';
import { AddPrendaScreen } from '../Vista/AddPrendaScreen.js';
import { CombinacionesScreen } from '../Vista/CombinacionesScreen.js'

// --- INSTANCIAS DE LAS VISTAS ---
const splashView = new SplashScreen();
const mainView = new MainScreen();
const armarioView = new ArmarioScreen();
const addPrendaView = new AddPrendaScreen();
const combinacionesView = new CombinacionesScreen();

// Contenedor raíz definido en index.html
const appContainer = document.getElementById('app');

/*
  FUNCIÓN: mostrarPantalla()
  QUÉ HACE: Muestra la pantalla seleccionada dentro del
  contenedor principal de la aplicación.
*/
function mostrarPantalla(nombrePantalla) {

    // Pantalla del armario
    if (nombrePantalla === 'armario') {
        appContainer.innerHTML = armarioView.render();

    // Pantalla para añadir prendas
    } else if (nombrePantalla === 'add-prenda') {
        appContainer.innerHTML = addPrendaView.render();

    // Pantalla de combinaciones
    } else if (nombrePantalla === 'combinaciones') {
        appContainer.innerHTML = combinacionesView.render();

    // Pantalla principal
    } else {
        appContainer.innerHTML = mainView.render();
    }
}

/*
  EVENTO: click
  QUÉ HACE: Detecta los botones que tienen el atributo
  data-pantalla y cambia a la pantalla correspondiente.
*/
appContainer.addEventListener('click', (evento) => {

    const boton = evento.target.closest('[data-pantalla]');

    if (boton) {
        const pantalla = boton.dataset.pantalla;
        mostrarPantalla(pantalla);
    }

});


/*
  EVENTO: submit
  QUÉ HACE: Detecta cuando se intenta enviar el
  formulario de añadir prenda.

  Por ahora evitamos su envío porque todavía
  no tenemos implementado el guardado.

  Aun no lo entiendo del todo pero lo hare 
*/
appContainer.addEventListener('submit', (evento) => {

    // Comprobamos que sea nuestro formulario
    if (evento.target.id === 'formulario-prenda') {

        // Evitamos que se envíe y recargue la página
        evento.preventDefault();

    }

});



/*
  FUNCIÓN: iniciarApp()
  QUÉ HACE: Muestra primero la Splash Screen y después
  de 3,5 segundos carga la pantalla principal.
*/
function iniciarApp() {

    // Mostramos la pantalla de presentación
    appContainer.innerHTML = splashView.render();

    // Después mostramos la pantalla principal
    setTimeout(() => {
        mostrarPantalla('inicio');
    }, 3500);

}

// Ejecución automática al arrancar la aplicación
iniciarApp();