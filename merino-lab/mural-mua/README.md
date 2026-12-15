# El mural que canta

Una versión pequeña de una idea para un juego de física: colocar marcas sobre una pared para que una brocha que acelera las alcance en los segundos 1, 2, 3 y 4.

Abre `index.html` en el navegador. No necesita instalar nada. Cambia la aceleración y las posiciones, compara los tiempos de llegada y prueba el recorrido.

Con 2 m/s², las posiciones correctas son 1, 4, 9 y 16 metros. El movimiento se calcula usando x = at²/2 y la animación se actualiza con `requestAnimationFrame`.

La versión actual marca visualmente cada llegada; no reproduce sonido. Es una simulación didáctica, no un motor de física general. Hecha con HTML, CSS y JavaScript sin frameworks.
