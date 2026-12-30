package day03;

public class Method1 {
    public static void main(String[] args) {
        int total = add(3, 2);
        System.out.println(total);
        System.out.println(add(10, 5));

        printLine();
        printCourse("자바 기초", 3);
        printLine();
    }

    static int add(int a, int b) {
        return a + b;
    }

    static void printCourse(String title, int credit) {
        System.out.println(title + " (" + credit + "학점)");
    }

    static void printLine() {
        System.out.println("----------");
    }
}
