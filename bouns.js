
var findKthPositive = function(arr, k) {
    for (let num = 1; ; num++) {
        if (!arr.includes(num)) {
            k--;
        }

        if (k === 0) {
            return num;
        }
    }
};
