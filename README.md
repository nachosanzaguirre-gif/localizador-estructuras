# localizador-estructuras
Localizador de estructuras 2027

Aplicación para el móvil: `Localizador_Estructuras_Movil_2027.html`. Permite buscar estructuras, ordenarlas por cercanía, preparar y seguir rutas de inspección, guardarlas y cambiar la ubicación a la que lleva la navegación.

Los datos de cada usuario se guardan solo en su navegador. La copia de seguridad se descarga y se restaura desde la pestaña «Más».

Tras abrirla una vez con conexión, la aplicación también funciona sin cobertura (`sw.js`). El fondo del mapa y el cálculo por carretera necesitan conexión. Si cambias un archivo de `icons/`, `vendor/` o el manifiesto, sube el número de `CACHE` en `sw.js`.

Leaflet 1.9.4 está incluido en `vendor/leaflet`.
