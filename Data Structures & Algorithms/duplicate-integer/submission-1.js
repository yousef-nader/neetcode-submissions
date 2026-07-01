class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        return nums.sort((a,b)=>a-b).some((n,i,arr)=>n===arr[i+1])
    }
}
