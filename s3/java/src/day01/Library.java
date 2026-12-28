package day01;

public class Library {
    public static void main(String[] args) {
        String libraryName = "중앙 도서관";
        final int MAX_BORROW = 5;
        int borrowed = 3;
        int daysLate = 4;
        int price1 = 12000;
        int price2 = 15000;
        int price3 = 18000;
        int total = price1 + price2 + price3;
        double average = (double) total / 3;

        System.out.println(libraryName);
        System.out.println("빌린 책 : " + borrowed + "권, 합계 : " + total + "원");
        System.out.println("한 권 평균 : " + average + "원");
        if (MAX_BORROW > borrowed) {
            System.out.println("더 빌릴 수 있는 책 : " + (MAX_BORROW - borrowed) + "권");
        } else {
            System.out.println("대출 한도");
        }
        if (daysLate == 0) {
            System.out.println("연체 없음");
        } else if (daysLate <= 7) {
            System.out.println("연체 " + daysLate + "일 : 경고");
        } else {
            System.out.println("대출 정지");
        }
    }
}
