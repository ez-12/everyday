package day03;

public class Overload {
    public static void main(String[] args) {
        System.out.println(max(3, 7));
        System.out.println(max(3.5, 1.2));
        System.out.println(max(3, 9, 5));
    }

    static int max(int a, int b) {
        return a > b ? a : b;
    }

    static double max(double a, double b) {
        return a > b ? a : b;
    }

    static int max(int a, int b, int c) {
        return max(max(a, b), c);
    }
}
