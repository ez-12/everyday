package day01;

public class CourseCard {
   public static void main(String[] args) {
       int credit = 3;
       String title ="자바 기초";
       String instructor = "김자바";
       String classroom = "B202";
       int seat = 3;

       System.out.println("=== 과목 카드 ===");
       System.out.println("과목 : " + title + (credit + "학점"));
       System.out.println("강사 : " + instructor + " / " + "강의실 : " + classroom);
       System.out.println("남은 자리 : " + seat);
       if (seat > 5) {
           System.out.println("안내 : 신청 가능");
       } else if (seat <= 5) {
           System.out.println("안내 : 마감 임박");
       } else if (seat == 0){
           System.out.println("마감");
       }
   }
}
