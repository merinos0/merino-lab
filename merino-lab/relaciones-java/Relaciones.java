import java.util.Scanner;

public class Relaciones {
    static boolean reflexiva(int[][] r) {
        for (int i = 0; i < r.length; i++)
            if (r[i][i] == 0) return false;
        return true;
    }

    static boolean simetrica(int[][] r) {
        for (int i = 0; i < r.length; i++)
            for (int j = 0; j < r.length; j++)
                if (r[i][j] != r[j][i]) return false;
        return true;
    }

    static boolean antisimetrica(int[][] r) {
        for (int i = 0; i < r.length; i++)
            for (int j = i + 1; j < r.length; j++)
                if (r[i][j] == 1 && r[j][i] == 1) return false;
        return true;
    }

    static boolean transitiva(int[][] r) {
        for (int i = 0; i < r.length; i++)
            for (int j = 0; j < r.length; j++)
                for (int k = 0; k < r.length; k++)
                    if (r[i][j] == 1 && r[j][k] == 1 && r[i][k] == 0)
                        return false;
        return true;
    }

    static String respuesta(boolean b) {
        return b ? "Si" : "No";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Numero de elementos (1-20): ");
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        if (n < 1 || n > 20) return;
        int[][] r = new int[n][n];
        System.out.println("Escribe la matriz de la relacion, fila por fila:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (!sc.hasNextInt()) {
                    System.out.println("Entrada invalida.");
                    return;
                }
                int x = sc.nextInt();
                if (x != 0 && x != 1) {
                    System.out.println("Solo se permiten ceros y unos.");
                    return;
                }
                r[i][j] = x;
            }
        }
        boolean a = reflexiva(r), b = simetrica(r);
        boolean c = antisimetrica(r), d = transitiva(r);
        System.out.println("Reflexiva: " + respuesta(a));
        System.out.println("Simetrica: " + respuesta(b));
        System.out.println("Antisimetrica: " + respuesta(c));
        System.out.println("Transitiva: " + respuesta(d));
        System.out.println("Equivalencia: " + respuesta(a && b && d));
        System.out.println("Orden parcial: " + respuesta(a && c && d));
        sc.close();
    }
}
