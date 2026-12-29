package day02;

public class ArrayStats {
    public static void main(String[] args) {
        int[] scores = {85, 92, 58, 78, 96};

        int total = 0;
        int count = 0;
        int max = scores[0];

        for (int score : scores) {
            total += score;
            if (score >= 80) {
                count++;
            }
            if (score > max) {
                max = score;
            }
        }

        System.out.println("평균: " + (double) total / scores.length);
        System.out.println("80점 이상: " + count + "명");
        System.out.println("최고점: " + max);
    }
}
