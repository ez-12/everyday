package day02;

public class Login {
    public static void main(String[] args) {
        String saveId = "java25";
        String input = "JAVA25";

        String id = input.toLowerCase();
        System.out.println(id);
        System.out.println(id == saveId);
        System.out.println(id.equals(saveId));

        if (id.equals(saveId)) {
            System.out.println("환영합니다.");
        } else {
            System.out.println("없는 아이디입니다");
        }
    }
}
