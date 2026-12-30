package day02;

public class IdCheck {
    public static void main(String[] args) {
        String id = "a12345";

            if (id.isBlank()) {
                System.out.println("아이디를 입력해 주세요");
            } else if (id.contains(" ")) {
                System.out.println("공백은 넣을 수 없습니다");
            } else if (id.length() < 6) {
                System.out.println("여섯 글자 이상으로 정해 주세요");
            } else if (id.toLowerCase().contains("admin")) {
                System.out.println("admin은 사용할 수 없습니다");
            } else {
                System.out.println(id + ": 사용할 수 있습니다");
            }
    }
}
