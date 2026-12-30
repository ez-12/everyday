package day03;

public class ScoreTable {
    public static void main(String[] args) {
        String[] names = {"이영희", "김철수", "박민수"};
        int[] scores = {92, 58, 81};

        printTable(names, scores);
        System.out.println("평균: " + average(scores) + "점");
        System.out.println("1등: " + names[maxIndex(scores)]);
    }

    static void printTable(String[] names, int[] scores) {
        for (int i = 0; i < names.length; i++) {
            System.out.println(names[i] + " " + grade(scores[i]));
        }
    }

    static String grade(int score) {
        if (score >= 90) return "A";
        if (score >= 80) return "B";
        if (score >= 70) return "C";
        return "F";
    }

    static double average(int[] scores) {
        int total = 0;
        for (int score : scores) {
            total += score;
        }
        return (double) total / scores.length;
    }

    static int maxIndex(int[] scores) {
        int index = 0;
        for (int i = 1; i < scores.length; i++) {
            if (scores[i] > scores[index]) {
                index = i;
            }
        }
        return index;
    }
}