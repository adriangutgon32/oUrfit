/*
 * PROYECTO: oUrFit - PWA DAM2B (Curso 26/27)
 * AUTOR: Adrián Gutiérrez González
 * ARCHIVO: js/Vista/CombinacionesScreen.js
 *
 * Pantalla destinada a crear combinaciones de ropa.
 */

export class CombinacionesScreen {

    render() {

        return `
            <div class="main-screen">

                <!-- Contenido principal -->
                <main class="app-content">

                    <!-- Título de la pantalla -->
                    <h2>Mis combinaciones</h2>

                    <!-- Mensaje provisional -->
                    <p>
                        En un futuro aquí podrás crear
                        combinaciones con las prendas de tu armario.
                    </p>

                    <!-- Botón para volver al inicio -->
                    <button
                        type="button"
                        class="boton boton-secundario"
                        data-pantalla="inicio">
                        Volver al inicio
                    </button>

                </main>

                <!-- Pie de página -->
                <footer class="app-footer">
                    <p>oUrFit - Tu perchero digital</p>
                    <p>Proyecto PWA - 2º DAM</p>
                </footer>

            </div>
        `;
    }
}