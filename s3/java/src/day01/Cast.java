package day01;

public class Cast {
    public static void main(String[] args) {
        double height = 170;
        System.out.println(height);

        int score = (int) 89.9;
        System.out.println(score);

        int credit = Integer.parseInt("3");
        double average = Double.parseDouble("4.2");
        System.out.println(credit + 1);
        System.out.println(average + 0.1);

        String text = String.valueOf(3);
        System.out.println(text + 1);
    }
}
