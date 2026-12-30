package day03;

public class ApplyCheck {
    public static void main(String[] args) {
        System.out.println(apply("리액트", 9, 6));
        System.out.println(apply("  ", 9, 6));
        System.out.println(apply("자료구조", 15, 6));
    }

    static String apply(String title, int myCredit, int credit) {
        if (title.isBlank()) {
            return "과목 이름을 입력해 주세요";
        }
        if (myCredit + credit > 18) {
            return title + ": 18학점을 넘습니다";
        }
        return title + ": 신청 완료";
    }
}
