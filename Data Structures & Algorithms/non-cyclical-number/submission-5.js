class Solution {
    isHappy(n) {
        const set = new Set();
        let curr = n;

        while (true) {
            let sum = 0;

            while (curr > 0) {
                const digit = curr % 10;

                sum += digit * digit;
                curr = Math.floor(curr / 10);
            }

            if (sum === 1) {
                return true;
            }

            if (set.has(sum)) {
                return false;
            }

            set.add(sum);

            curr = sum;
        }
    }
}