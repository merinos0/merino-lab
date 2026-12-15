# FPS no es todo

Un programa en C para entender por qué un juego puede sentirse trabado aunque el contador de FPS parezca aceptable. La idea nació de comparar rendimiento y fluidez en juegos de PC.

Lee los tiempos de fotogramas en milisegundos desde un archivo de texto, calcula el FPS promedio a partir del tiempo total y muestra los picos de latencia. Utiliza un arreglo, lectura de archivos y ordenamiento por inserción para calcular el percentil 99 (método de rango más próximo).

```sh
gcc -std=c11 -Wall -Wextra frametime.c -o frametime
./frametime ejemplo.txt
```

En Windows, ejecuta `frametime.exe ejemplo.txt` desde una terminal en la carpeta del proyecto. También puedes compilar el archivo con Code::Blocks.

El archivo de ejemplo contiene datos inventados para probar el cálculo, no mediciones de mi PC. Cada valor es la duración de un fotograma; no son FPS. El programa no mide el rendimiento en tiempo real. El límite es de 10 000 muestras.

El P99 es un tiempo de fotograma, no la métrica 1% low FPS. A mayor tiempo, menor fluidez.
