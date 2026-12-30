package day03;

public class Early {
    public static void main(String[] args) {
        System.out.println(findIndex("리액트"));
        System.out.println(findIndex("파이썬"));

        apply("리액트");
        apply("파이썬");
    }

    static int findIndex(String title) {
        String[] titles = {"자바 기초", "리액트", "데이터베이스"};

        for (int i = 0; i < titles.length; i++) {
            if (titles[i].equals(title)) {
                return i;
            }
        }
        return -1;
    }

    static void apply(String title) {
        if (findIndex(title) == -1) {
            System.out.println(title + " : 없는 과목");
            return;
        }
        System.out.println(title + ": 신청 완료");
    }
}
