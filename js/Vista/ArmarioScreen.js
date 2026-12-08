
/*
================================================================================
  PROYECTO: oUrFit - PWA DAM2B (Curso 26/27)
  AUTOR: Adrián Gutiérrez González
  ARCHIVO: js/Vista/ArmarioScreen.js

  DESCRIPCIÓN Y PROPÓSITO:
  Pantalla del armario digital donde se mostrarán las prendas.
  De momento contiene la estructura HTML de la pantalla
  y permite regresar a la pantalla principal.
================================================================================
*/

export class ArmarioScreen {

    // Método que devuelve el HTML de la pantalla Mi armario.
    render() {
        return `
            <div class="main-screen">

                <!-- Cabecera de la aplicación -->
                <header class="app-header">
                    <div class="marca">

                        <img
                            src="./imagenes/iconoAppArmario.png"
                            alt="Logo de oUrFit"
                            class="header-logo"
                        >

                        <div>
                            <h1>oUrFit</h1>
                            <p>Tu perchero digital</p>
                        </div>

                    </div>
                </header>

                <!-- Contenido principal de Mi armario -->
                <main class="app-content">

                    <h2>Mi armario</h2>

                    <p>
                        Aquí podrás guardar y organizar
                        todas tus prendas de ropa.
                    </p>

                    <!-- Botón para acceder al formulario de nueva prenda -->
                    <button
                        type="button"
                        class="boton boton-principal"
                        data-pantalla="add-prenda">
                        + Añadir prenda
                    </button>

                    <!-- Botón para volver a la pantalla principal -->
                    <button
                        type="button"
                        class="boton boton-secundario"
                        data-pantalla="inicio">
                        Volver al inicio
                    </button>

                </main>

                <!-- Pie de página de la aplicación -->
                <footer class="app-footer">
                    <p>oUrFit - Tu perchero digital</p>
                    <p>Proyecto PWA - 2º DAM</p>
                </footer>

            </div>
        `;
    }
}
