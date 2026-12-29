package day02;

public class Keyword {
    public static void main(String[] args) {
        String title = "자바 기초";
        String input = "  자바 ";

        if (input.isBlank()) {
            System.out.println("검색어를 입력해 주세요");
        } else if (title.contains(input.trim())) {
            System.out.println(title + " : 찾았습니다");
        } else {
            System.out.println("맞는 과목이 없습니다");
        }
    }
}
