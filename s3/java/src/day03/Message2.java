package day03;

public class Message2 {
    public static void main(String[] args) {
        printApplied("자바 기초", 3);
        printApplied("리액트", 6);
        printApplied("자료구조", 6);
    }

    static void printApplied(String title, int credit) {
        System.out.println(title + " (" + credit + "학점)");
        System.out.println("신청이 완료되었습니다");
    }
}
