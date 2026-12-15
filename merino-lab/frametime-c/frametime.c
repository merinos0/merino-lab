#include <stdio.h>
#include <stdlib.h>
#include <math.h>

#define MAX 10000

void ordenar(double a[], int n) {
    int i, j;
    double aux;
    for (i = 1; i < n; i++) {
        aux = a[i];
        j = i - 1;
        while (j >= 0 && a[j] > aux) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = aux;
    }
}

int main(int argc, char *argv[]) {
    double tiempos[MAX], suma = 0, peor = 0, x, p99;
    int n = 0, lentos = 0, leido, indice;
    FILE *archivo;

    if (argc != 2) {
        printf("Uso: frametime archivo.txt\n");
        return 1;
    }
    archivo = fopen(argv[1], "r");
    if (archivo == NULL) {
        puts("No se pudo abrir el archivo.");
        return 1;
    }
    while ((leido = fscanf(archivo, "%lf", &x)) == 1) {
        if (!isfinite(x) || x <= 0 || n == MAX) {
            puts("Dato invalido o limite de muestras superado.");
            fclose(archivo);
            return 1;
        }
        tiempos[n++] = x;
        suma += x;
        if (x > peor) peor = x;
        if (x > 33.333333) lentos++;
    }
    fclose(archivo);
    if (leido != EOF || n == 0 || !isfinite(suma)) {
        puts("Se necesitan tiempos validos en milisegundos.");
        return 1;
    }
    ordenar(tiempos, n);
    indice = (99 * n + 99) / 100 - 1;
    p99 = tiempos[indice];
    printf("Muestras: %d\n", n);
    printf("FPS promedio: %.2f\n", 1000.0 * n / suma);
    printf("Tiempo promedio: %.2f ms\n", suma / n);
    printf("P99 de frametime: %.2f ms\n", p99);
    printf("Peor fotograma: %.2f ms\n", peor);
    printf("Fotogramas de mas de 33.33 ms: %d (%.2f%%)\n", lentos, 100.0 * lentos / n);
    return 0;
}
