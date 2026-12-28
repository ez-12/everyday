package day01;

public class ScoreReport {
    public static void main(String[] args) {
        int html = Integer.parseInt("90");
        int css = Integer.parseInt("85");
        int js = Integer.parseInt("78");
        int jsx = Integer.parseInt("50");

        int total = html + css + js + jsx;
        double average = (double) total / 4;
        boolean re = (html < 60 && css < 60 && js < 60 && jsx < 60);

        System.out.println("총점 : " + total);
        System.out.println("평균 : " + average);
        if (average >= 80 && !re) {
            System.out.println("결과 : 통과");
        }else {
            System.out.println("결과 : 재시험");
        }
    }
}
