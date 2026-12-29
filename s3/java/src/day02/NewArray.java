package day02;

import java.util.Arrays;

public class NewArray {
    public static void main(String[] args) {
        int[] scores = new int[3];
        String[] names = new String[3];
        boolean[] checks = new boolean[3];

        System.out.println(Arrays.toString(scores));
        System.out.println(Arrays.toString(names));
        System.out.println(Arrays.toString(checks));

        scores[0] = 90;
        names[0] = "이영희";
        System.out.println(names[0] + " " + scores[0]);
    }
}
