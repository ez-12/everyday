package day03;

public class Method2 {
    public static void main(String[] args) {
        int[] scores = {85, 92, 78};

        System.out.println(sum(scores));
        System.out.println(average(scores));
        System.out.println(isPassed(average(scores)));
    }

    static int sum(int[] numbers) {
        int total = 0;
        for (int number : numbers) {
            total += number;
        }
        return total;
    }

    static double average(int[] numbers) {
        return (double) sum(numbers) / numbers.length;
    }

    static boolean isPassed(double score) {
        return score >= 80;
    }
}
