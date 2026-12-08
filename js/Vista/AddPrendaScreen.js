/*
 *   PROYECTO: oUrFit - PWA DAM2B (Curso 26/27)
 *   AUTOR: Adrián Gutiérrez González
 *   ARCHIVO: js/Vista/AddPrendaScreen.js
 *
 *   Esta pantalla permitirá introducir los datos
 *   de una prenda nueva en nuestro armario.
 *
 *   Por ahora solamente diseñamos la interfaz:
 *   - No utilizamos base de datos.
 *   - No utilizamos APIs.
 *   - No guardamos información.
 */


export class AddPrendaScreen {
    render() {

        return `
            <div class="main-screen">
            
              <main class="app-content">

                <!-- Título de la pantalla -->
                <h2>Añadir prenda</h2>

                <!-- Formulario para añadir una prenda -->
                <form id="formulario-prenda">
                

                   <!-- Nombre de la prenda -->
                   <label for="nombre">Nombre:</label>
                   <input type="text" id="nombre" placeholder="Ej: Camiseta blanca">
                   
                   <!--Saltos de linea, simple estética -->
                   <br><br>

                   <!-- Categoría de la prenda, se iran añadiendo mas xq se van ocurriendo demasiadas -->
                   <label for="categoria">Categoría:</label>
                   <select id="categoria">
                      <option value="camiseta">Camiseta</option>
                      <option value="camisa">Camisa</option>
                      <option value="top">Top</option>
                      <option value="chaqueta">Chaqueta</option>
                      <option value="abrigo">Abrigo</option>
                      <option value="pantalon">Pantalon</option>
                      <option value="falda">Falda</option>
                      <option value="vestido">Vestido</option>
                      <option value="deportivas">Deportivas</option>
                      <option value="zapatos">Zapatos</option>
                      <option value="botas">Botas</option>
                    </select>
                    
                    <br><br>

                    <!--Color de la prenda (no se si deberia ser un select tambien o no para futuros filtros¿?) -->
                    <label for="color">Color:</label>
                    <input type="text" id="color" placeholder="Ej: Negro">

                    <br><br>

                    <!-- Botón para guardar la prenda -->
                    <button
                        type="submit"
                        class="boton boton-guardarprenda"
                        id="btn-guardar-prenda">
                        Guardar prenda
                    </button>

                    <!-- Botón para volver al armario -->
                    <button
                        type="button"
                        class="boton boton-secundario"
                        data-pantalla="armario">
                        Volver
                    </button>  

                </form> 
                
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