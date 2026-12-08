/*
================================================================================
  PROYECTO: oUrFit - PWA DAM2B
  ARCHIVO: js/Vista/SplashScreen.js

  DESCRIPCIÓN Y PROPÓSITO:
  Pantalla de presentación de la aplicación.
  Muestra el logotipo, el nombre y el eslogan de oUrFit
  antes de acceder a la pantalla principal.
================================================================================
*/

export class SplashScreen {

    // Método que devuelve el HTML de la pantalla de presentación.
    render() {
        return `
            <div class="splash-screen">

                <!-- Logotipo de la aplicación -->
                <img
                    src="./imagenes/logotipoAppArmarioAbierto.png"
                    alt="Logo de oUrFit"
                    class="splash-logo"
                >

                <!-- Nombre y eslogan de la aplicación -->
                <h1>oUrFit</h1>
                <p>¿Qué nos ponemos hoy?</p>

            </div>
        `;
    }
}