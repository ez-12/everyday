package day03;

public class TimeTable {
    public static void main(String[] args) {
        System.out.println("09:30은 " + times("09:30") + "분");
        System.out.println("13:00은 " + times("13:00") + "분");

        time("자바 기초", "09:00", "10:30");
        time("리액트", "10:00", "12:00");
        time("자료구조", "10:30", "12:00");

        System.out.println("자바 기초와 리액트 겹침 : " + isOverlap("09:00", "10:30", "10:00", "12:00"));
        System.out.println("자바 기초와 자료구조 겹침 : " + isOverlap("09:00", "10:30", "10:30", "12:00"));
    }

    static int times(String time) {
        int h = Integer.parseInt(time.substring(0, 2));
        int m = Integer.parseInt(time.substring(3, 5));

        return h * 60 + m;
    }

    static void time(String title, String start, String end) {
        System.out.println(title + " " + start + "~" + end + " (" + (times(start) - times(end)) + "분)");
    }

    static boolean isOverlap(String start1, String end1, String start2, String end2) {
        return (times(end1) - times(start1)) < (times(end2) - times(start2));
    }
}
