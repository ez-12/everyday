package day01;

public class Types {
    public static void main(String[] args) {
        String title = "자바 기초";
        int credit = 3;
        long courseId = 1001;
        double average = 4.2;
        boolean open = true;

        System.out.println(title);
        System.out.println(credit);
        System.out.println(courseId);
        System.out.println(average);
        System.out.println(open);

        credit = 2;
        System.out.println("바꾼 학점: " + credit);
    }
}
