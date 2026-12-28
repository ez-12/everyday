package day01;

public class Divide {
    public static void main(String[] args) {
        System.out.println(7 / 2);
        System.out.println(7 / 2.0);
        System.out.println(7 % 2);

        int korean = 90;
        int english = 85;
        int math = 78;
        int total = korean + english + math;

        System.out.println("평균: " + total / 3);
        System.out.println("평균: " + total / 3.0);
        System.out.println("평균: " + (double) total / 3);
    }
}
