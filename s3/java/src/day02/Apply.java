package day02;

public class Apply {
    public static void main(String[] args) {
        final int MAX_CREDIT = 18;

        String title = "리엑트";
        int credit = 6;
        int personnel = 30;
        int applicant = 27;
        int cartCredit = 9;

        int total = cartCredit + credit;

        if (title.isBlank()) {
            System.out.println("과목 이름을 입력해 주세요.");
        } else if (applicant >= personnel) {
            System.out.println("정원이 찼습니다");
        } else if (total > MAX_CREDIT) {
            System.out.println("18학점을 넘습니다");
        } else {
            System.out.println(title + " 신청 완료");
            System.out.println("담은 학점 : " + total);
        }
        System.out.print("");
    }
}
