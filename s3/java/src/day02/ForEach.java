package day02;

public class ForEach {
    public static void main(String[] args) {
        String[] titles = {"자바 기초", "리액트", "데이터베이스"};
        int[] credits = {3, 3, 2};

        for (int i = 0; i < titles.length; i++) {
            System.out.println((i + 1) + ". " + titles[i]);
        }

        int total = 0;
        for (int credit : credits) {
            total += credit;
        }
        System.out.println("합계 : " + total);
    }
}
