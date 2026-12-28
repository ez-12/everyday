package day01;

public class Grade {
    public static void main(String[] args) {
        int score = 85;
        String grade;

        if (score >= 90) {
            grade = "A";
        } else if (score >= 80) {
            grade ="B";
        } else if (score >= 70) {
            grade = "C";
        } else {
            grade = "F";
        }
        System.out.println("등급 : " + grade);

        String resilt = score >= 60 ? "통과" : "재시험";
        System.out.println(resilt);
    }
}
