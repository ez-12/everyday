package day02;

import java.util.Arrays;

public class Arrays1 {
    public static void main(String[] args) {
        String[] titles = {"자바 기초", "리액트", "데이터베이스"};
        int[] credits = {3, 3, 2};

        System.out.println(titles[0]);
        System.out.println(titles.length);
        System.out.println(credits[2]);

        credits[2] = 4;
        System.out.println(Arrays.toString(credits));
        System.out.println(Arrays.toString(titles));
    }
}
