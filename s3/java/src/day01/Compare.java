package day01;

public class Compare {
    public static void main(String[] args) {
        int credit = 15;
        int add = 3;

        System.out.println(credit + add > 18);
        System.out.println(credit + add == 18);
        System.out.println(credit != 15);

        boolean open = true;
        int left = 0;
        System.out.println(open && left > 0);
        System.out.println(open || left > 0);
        System.out.println(!open);
    }
}
