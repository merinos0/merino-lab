# Relaciones a mano (y en Java)

Una herramienta de consola para comprobar ejercicios de matemáticas discretas. En lugar de revisar a mano cada par y cada terna, introduzco la matriz de una relación y el programa comprueba sus propiedades.

```sh
javac Relaciones.java
java Relaciones
```

También se puede abrir la clase en BlueJ y ejecutar `main`.

Ejemplo: una relación sobre tres elementos.

```text
3
1 1 1
0 1 1
0 0 1
```

Es reflexiva, antisimétrica y transitiva; no simétrica. Es un orden parcial. El programa utiliza matrices y ciclos, sin librerías externas. La comprobación de transitividad recorre todas las ternas, así que su complejidad es O(n³).

Por ahora acepta conjuntos de 1 a 20 elementos. No calcula cierres ni dibuja grafos.
