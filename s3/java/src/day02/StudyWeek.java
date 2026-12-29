package day02;

import java.util.Arrays;

public class StudyWeek {
    public static void main(String[] args) {
        String[] days = {"월", "화", "수", "목", "금", "토", "일"};
        int[] studyHours = {2, 3, 1, 4, 2, 5, 3};
        int total = 0;
        int goodDays = 0;
        int bestDay = 0;

        for (int i = 0; i < studyHours.length; i++) {
            System.out.println(days[i] + ": " + studyHours[i] + "시간");
            total += studyHours[i];
            if (studyHours[i] >= 3) {
                goodDays++;
            }
            if (studyHours[i] > studyHours[bestDay]) {
                bestDay = i;
            }
        }

        System.out.println("이번 주 공부: " + total + "시간");
        System.out.println(total >= 20 ? "주간 목표 달성" : "목표까지 " + (20 - total) + "시간");
        System.out.println("3시간 이상: " + goodDays + "일");
        System.out.println("가장 많이 공부한 요일: " + days[bestDay]);
    }
}
