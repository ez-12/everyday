package day02;

public class WhileLoop {
    public static void main(String[] args) {
        int credit = 0;
        int count = 0;

        while (credit < 18) {
            credit += 4;
            count++;
        }
        System.out.println(count + "과목, " + credit + "학점");

        for (int i = 1; i <= 10; i++) {
            if (i % 2 == 0) {
                continue;
            }
            if (i > 7) {
                break;
            }
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
