
/*
================================================================================
  PROYECTO: oUrFit - Tu perchero digital (Curso 26/27)
  AUTOR: Adrián Gutiérrez González
  ARCHIVO: serviceWorker.js

  DESCRIPCIÓN Y PROPÓSITO:
  Gestiona la caché de la aplicación para permitir su
  funcionamiento sin conexión a Internet.
================================================================================
*/

// ================= 1. CONFIGURACIÓN DE LA CACHÉ =================
/*
  NOMBRE_CACHE: Identifica la versión actual de la caché.
  ARCHIVOS_A_CACHEAR: Recursos necesarios para ejecutar la PWA.
*/
const NOMBRE_CACHE = 'ourfit-v3';

const ARCHIVOS_A_CACHEAR = [
    './',
    './index.html',
    './css/styles.css',
    './js/Controlador/AppController.js',
    './js/Vista/SplashScreen.js',
    './js/Vista/MainScreen.js',
    './js/Vista/ArmarioScreen.js',
    './js/Vista/AddPrendaScreen.js',
    './js/Vista/CombinacionesScreen.js',
    './manifest.json',
    './imagenes/logotipoAppArmarioAbierto.png',
    './imagenes/iconoAppArmario.png'
];

// ================= 2. EVENTO INSTALL =================
/*
  EVENTO: install
  QUÉ HACE: Guarda los archivos principales de la aplicación
  en la caché cuando se instala el Service Worker.
*/
self.addEventListener('install', (evento) => {

    console.log('[Service Worker] Instalado correctamente.');

    evento.waitUntil(
        caches.open(NOMBRE_CACHE)
            .then((cache) => {
                return cache.addAll(ARCHIVOS_A_CACHEAR);
            })
    );
});

// ================= 3. EVENTO ACTIVATE =================
/*
  EVENTO: activate
  QUÉ HACE: Elimina las versiones antiguas de la caché
  para evitar almacenar archivos desactualizados.
*/
self.addEventListener('activate', (evento) => {

    evento.waitUntil(
        caches.keys().then((nombresCache) => {
            return Promise.all(
                nombresCache
                    .filter((nombre) => nombre.startsWith('ourfit-') &&
                                        nombre !== NOMBRE_CACHE)
                    .map((nombre) => caches.delete(nombre))
            );
        })
    );
});

// ================= 4. EVENTO FETCH =================
/*
  EVENTO: fetch
  QUÉ HACE: Intenta cargar primero los archivos desde Internet.
  Si no hay conexión, los recupera de la caché.
*/
self.addEventListener('fetch', (evento) => {

    evento.respondWith(
        fetch(evento.request)
            .catch(() => {

                console.log(
                    '[Service Worker] Sin conexión:',
                    evento.request.url
                );

                return caches.match(evento.request)
                    .then((respuestaEnCache) => {

                        if (respuestaEnCache) {
                            return respuestaEnCache;
                        }

                        return new Response(
                            'Recurso no disponible offline',
                            {
                                status: 404,
                                statusText: 'Not Found'
                            }
                        );
                    });
            })
    );
});
