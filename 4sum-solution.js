/**
 * Problem: 4Sum
 * Given an array nums of n integers, return an array of all the unique quadruplets 
 * [nums[a], nums[b], nums[c], nums[d]] such that:
 * - 0 <= a, b, c, d < n
 * - a, b, c, and d are distinct
 * - nums[a] + nums[b] + nums[c] + nums[d] == target
 * 
 * Example:
 * Input: nums = [1,0,-1,0,-2,2], target = 0
 * Output: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]
 */

/**
 * Approach 1: Two Pointers (Recommended)
 * Time Complexity: O(n³)
 * Space Complexity: O(1) excluding output
 * 
 * Pattern: Sort + Two Pointers + Skip Duplicates
 */
function fourSum1(nums, target) {
    const result = [];
    const n = nums.length;
    
    if (n < 4) return result;
    
    // Sort array để có thể dùng two pointers
    nums.sort((a, b) => a - b);
    
    // Fix first number
    for (let i = 0; i < n - 3; i++) {
        // Skip duplicates for first number
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        
        // Fix second number
        for (let j = i + 1; j < n - 2; j++) {
            // Skip duplicates for second number
            if (j > i + 1 && nums[j] === nums[j - 1]) continue;
            
            // Two pointers for remaining two numbers
            let left = j + 1;
            let right = n - 1;
            
            while (left < right) {
                const sum = nums[i] + nums[j] + nums[left] + nums[right];
                
                if (sum === target) {
                    result.push([nums[i], nums[j], nums[left], nums[right]]);
                    
                    // Skip duplicates for left pointer
                    while (left < right && nums[left] === nums[left + 1]) left++;
                    while (left < right && nums[right] === nums[right - 1]) right--;
                    
                    left++;
                    right--;
                } else if (sum < target) {
                    left++;
                } else {
                    right--;
                }
            }
        }
    }
    
    return result;
}

/**
 * Approach 2: Hash Set (Alternative)
 * Time Complexity: O(n³)
 * Space Complexity: O(n)
 * 
 * Pattern: Sort + Hash Set + Skip Duplicates
 */
function fourSum2(nums, target) {
    const result = [];
    const n = nums.length;
    
    if (n < 4) return result;
    
    nums.sort((a, b) => a - b);
    
    for (let i = 0; i < n - 3; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        
        for (let j = i + 1; j < n - 2; j++) {
            if (j > i + 1 && nums[j] === nums[j - 1]) continue;
            
            const seen = new Set();
            
            for (let k = j + 1; k < n; k++) {
                const complement = target - nums[i] - nums[j] - nums[k];
                
                if (seen.has(complement)) {
                    result.push([nums[i], nums[j], complement, nums[k]]);
                    
                    // Skip duplicates for k
                    while (k < n - 1 && nums[k] === nums[k + 1]) k++;
                }
                
                seen.add(nums[k]);
            }
        }
    }
    
    return result;
}

/**
 * Approach 3: General k-Sum (Recursive)
 * Time Complexity: O(n^(k-1))
 * Space Complexity: O(k) for recursion stack
 * 
 * Pattern: Recursive + Two Pointers
 */
function fourSum3(nums, target) {
    function kSum(nums, target, k, start = 0) {
        const result = [];
        const n = nums.length;
        
        if (start === n || nums[start] * k > target || target > nums[n - 1] * k) {
            return result;
        }
        
        if (k === 2) {
            return twoSum(nums, target, start);
        }
        
        for (let i = start; i < n; i++) {
            if (i > start && nums[i] === nums[i - 1]) continue;
            
            const subResults = kSum(nums, target - nums[i], k - 1, i + 1);
            
            for (const subResult of subResults) {
                result.push([nums[i], ...subResult]);
            }
        }
        
        return result;
    }
    
    function twoSum(nums, target, start) {
        const result = [];
        let left = start;
        let right = nums.length - 1;
        
        while (left < right) {
            const sum = nums[left] + nums[right];
            
            if (sum === target) {
                result.push([nums[left], nums[right]]);
                
                while (left < right && nums[left] === nums[left + 1]) left++;
                while (left < right && nums[right] === nums[right - 1]) right--;
                
                left++;
                right--;
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
        
        return result;
    }
    
    nums.sort((a, b) => a - b);
    return kSum(nums, target, 4);
}

// Test cases
function runTests() {
    console.log("=== 4SUM SOLUTION TESTING ===");
    console.log();
    
    // Test case 1
    const nums1 = [1, 0, -1, 0, -2, 2];
    const target1 = 0;
    console.log("Test case 1:");
    console.log("Input: nums =", nums1, ", target =", target1);
    console.log("Expected: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]");
    console.log();
    
    console.log("Approach 1 (Two Pointers):", fourSum1([...nums1], target1));
    console.log("Approach 2 (Hash Set):", fourSum2([...nums1], target1));
    console.log("Approach 3 (General k-Sum):", fourSum3([...nums1], target1));
    console.log();
    
    // Test case 2
    const nums2 = [2, 2, 2, 2, 2];
    const target2 = 8;
    console.log("Test case 2:");
    console.log("Input: nums =", nums2, ", target =", target2);
    console.log("Expected: [[2,2,2,2]]");
    console.log();
    
    console.log("Approach 1 (Two Pointers):", fourSum1([...nums2], target2));
    console.log("Approach 2 (Hash Set):", fourSum2([...nums2], target2));
    console.log("Approach 3 (General k-Sum):", fourSum3([...nums2], target2));
    console.log();
    
    // Test case 3
    const nums3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const target3 = 20;
    console.log("Test case 3:");
    console.log("Input: nums =", nums3, ", target =", target3);
    console.log("Expected: [[1,2,8,9],[1,3,7,9],[1,4,6,9],[1,4,7,8],[1,5,6,8],[2,3,6,9],[2,3,7,8],[2,4,5,9],[2,4,6,8],[2,5,6,7],[3,4,5,8],[3,4,6,7]]");
    console.log();
    
    console.log("Approach 1 (Two Pointers):", fourSum1([...nums3], target3));
    console.log("Approach 2 (Hash Set):", fourSum2([...nums3], target3));
    console.log("Approach 3 (General k-Sum):", fourSum3([...nums3], target3));
}

runTests();

/**
 * PATTERN ANALYSIS:
 * 
 * 1. **Two Pointers (Recommended)**:
 *    - Sort array trước
 *    - Fix 2 số đầu, dùng two pointers cho 2 số cuối
 *    - Skip duplicates cẩn thận
 *    - Time: O(n³), Space: O(1)
 * 
 * 2. **Hash Set (Alternative)**:
 *    - Sort array trước
 *    - Fix 2 số đầu, dùng Set cho số thứ 3, loop cho số thứ 4
 *    - Time: O(n³), Space: O(n)
 * 
 * 3. **General k-Sum (Advanced)**:
 *    - Recursive approach
 *    - Có thể áp dụng cho 2Sum, 3Sum, 4Sum, kSum
 *    - Time: O(n^(k-1)), Space: O(k)
 * 
 * KEY POINTS:
 * - Luôn sort array trước
 * - Skip duplicates cẩn thận
 * - Two pointers hiệu quả nhất cho 4Sum
 * - Có thể extend thành k-Sum
 */