package day02;

public class Weeks {
    public static void main(String[] args) {
        int assign = 0;

        for(int i = 1; i <= 8; i++) {
            String study = switch (i) {
                case 4 -> "중간고사";
                case 8 -> "기말고사";
                default -> "수업";
            };
            if (study.equals("수업") && i % 2 == 0) {
                study += " · 과제";
                assign++;
            }
            System.out.println(i + "주 : " + study);
        }
        System.out.println("과제는 모두 " + assign + "번");
    }
}

//확인: 시험이 있는 4주와 8주에는 과제가 붙지 않는다