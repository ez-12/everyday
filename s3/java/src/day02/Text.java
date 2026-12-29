package day02;

public class Text {
    public static void main(String[] args) {
        String time = "월 09:00-12:00";

        System.out.println(time.length());
        System.out.println(time.contains("월"));
        System.out.println(time.indexOf("-"));
        System.out.println(time.substring(2, 7));
        System.out.println(time.replace("월", "수"));

        String input = "  java  ";
        System.out.println("[" + input.trim() + "]");
        System.out.println(input.isBlank());
        System.out.println("JAVA".toLowerCase());
    }
}
