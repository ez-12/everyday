package day02;

public class Loop {
    public static void main(String[] args) {
        for (int i = 1; i <=3; i++) {
            System.out.println(i + "교시");
        }

        int sum = 0;
        for (int i = 1; i <= 10; i++) {
            sum += i;
        }
        System.out.println("합계 : " + sum);

        for (int i = 1; i <= 9; i++) {
            System.out.print(3 * i + " ");
        }
        System.out.println();
    }
}
