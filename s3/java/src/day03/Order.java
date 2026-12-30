package day03;

//3개 / 50000원
public class Order {
    public static void main(String[] args) {
        int[] myPrices = { 12000, 8000, 30000 };

        System.out.println("10% 할인 : " + discount(10000, 10));
        System.out.println("배송비 더하기 : " + withShipping(9000));
        System.out.println("30000원 무료 배송 : " + isFree(30000));
        System.out.println("50000원 무료 배송 : " + isFree(50000));
        System.out.println("20000원 결제 금액 : " + finalPrice(20000));
        System.out.println("60000원 결제 금액 : " + finalPrice(60000));
        System.out.println(formatOrder(myPrices));
    }

    static String toWon(int n) {
        return n + "원";
    }

    static int discount(int price, int percent) {
        return (price - price * percent / 100);
    }

    static int withShipping(int price) {
        int shipping = 3000;
        return price + shipping;
    }

    static boolean isFree(int price) {
        return price >= 50000;
    }

    static int finalPrice(int price) {
        int i = discount(price, 10);

        if (isFree(i)) {
            return i;
        }
        return withShipping(i);
    }

    static int sumPrices(int[] prices) {
        int total = 0;

        for (int i = 0; i < prices.length; i++) {
            total = total + prices[i];
        }
        return total;
    }

    static String formatOrder(int[] prices) {
        return (prices.length) + "개 / " + toWon(sumPrices(prices));
    }
}