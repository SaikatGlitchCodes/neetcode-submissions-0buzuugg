class Solution {
    nextNumber(n){
        let sum = 0;
        while(n>0){
            sum += (n % 10) * (n % 10);
            n = Math.floor(n/10);
        }
        return sum;
    }
    isHappy(n) {
        let slow = n;
        let fast = this.nextNumber(n);
        while(fast!=1 && fast != slow){
            slow = this.nextNumber(slow);
            fast = this.nextNumber(this.nextNumber(fast))
        }
        return fast  == 1
    }
}