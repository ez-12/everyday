package day01;

public class Final {
    public static void main(String[] args) {
        final int MAX_CREDIT = 18;
        int total = 15;

        total = total + 3;
        System.out.println(total + " / " + MAX_CREDIT);
        System.out.println(total <= MAX_CREDIT);
    }
}
