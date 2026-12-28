package day01;

public class StudyTime {
    public static void main(String[] args) {
        int study = 7384;

        int h =  study / 3600;
        int m =  (study % 3600) / 60;
        int s =  (study % 3600) % 60;

        System.out.println(study + "초");
        System.out.println(h + "시간" + m + "분" + s + "초");
    }
}
