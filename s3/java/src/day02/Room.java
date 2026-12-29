package day02;

public class Room {
    public static void main(String[] args) {
        String day = "수";

        switch (day) {
            case "월", "수" -> System.out.println("자바 기초");
            case "화", "목" -> System.out.println("리액트");
            case "금" -> System.out.println("데이터베이스");
            default -> System.out.println("수업 없음");
        }
        String room = switch (day) {
            case "월", "수" -> "A101";
            case "화", "목" -> "B202";
            default -> "없음";
        };
        System.out.println("강의실 : " + room);
    }
}
