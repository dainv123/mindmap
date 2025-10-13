/**
 * Phân tích solution của user
 */

// Solution của user
var findTarget = function(root, target) {
    const s = new Map();
    const nums = [];

    const converter = function (node) {
        if (!node) return;
        converter(node.left);
        nums.push(node.val);
        converter(node.right);
    }

    converter(root)
    
    for (let i =0;i<nums.length;i++) {
        console.log(i)
        const d = target - nums[i];
        console.log(d)

        if (s.has(d)) {
            // return [s.get(d),i]
            return true
        }
        console.log(nums[i],i)
        s.set(nums[i],i);
    }

    return false
};

// Test với BST: [5,3,6,2,4,null,7], target = 9
// Expected: true (2+7=9, 3+6=9, 4+5=9)

console.log("=== PHÂN TÍCH SOLUTION CỦA USER ===");
console.log();

console.log("1. APPROACH: Đây là approach nào?");
console.log("✅ Đây là Approach 1: Inorder + Hash Set");
console.log("   - Bước 1: Inorder traversal để có mảng đã sắp xếp");
console.log("   - Bước 2: Dùng Hash Set để tìm complement");
console.log();

console.log("2. VẤN ĐỀ:");
console.log("❌ Vấn đề 1: Dùng Map thay vì Set");
console.log("   - Map lưu (value, index) nhưng không cần index");
console.log("   - Set đơn giản hơn: chỉ cần biết có tồn tại hay không");
console.log();

console.log("❌ Vấn đề 2: Tạo mảng nums không cần thiết");
console.log("   - Inorder traversal tạo mảng [2,3,4,5,6,7]");
console.log("   - Nhưng sau đó lại dùng for loop thay vì two pointers");
console.log("   - Mất đi lợi ích của mảng đã sắp xếp");
console.log();

console.log("❌ Vấn đề 3: Logic không tối ưu");
console.log("   - Dùng for loop thay vì two pointers");
console.log("   - Không tận dụng được tính chất BST");
console.log();

console.log("3. SOLUTION TỐT HƠN:");
console.log();

// Approach 1: Inorder + Two Pointers (tận dụng mảng đã sắp xếp)
function findTargetOptimized1(root, target) {
    const nums = [];
    
    // Inorder traversal
    function inorder(node) {
        if (!node) return;
        inorder(node.left);
        nums.push(node.val);
        inorder(node.right);
    }
    
    inorder(root);
    
    // Two pointers với mảng đã sắp xếp
    let left = 0;
    let right = nums.length - 1;
    
    while (left < right) {
        const sum = nums[left] + nums[right];
        if (sum === target) return true;
        else if (sum < target) left++;
        else right--;
    }
    
    return false;
}

// Approach 2: Hash Set + DFS (đơn giản nhất)
function findTargetOptimized2(root, target) {
    const seen = new Set();
    
    function dfs(node) {
        if (!node) return false;
        
        const complement = target - node.val;
        if (seen.has(complement)) return true;
        
        seen.add(node.val);
        
        return dfs(node.left) || dfs(node.right);
    }
    
    return dfs(root);
}

console.log("4. SO SÁNH PERFORMANCE:");
console.log();

// Test với BST: [5,3,6,2,4,null,7]
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

const root = new TreeNode(5);
root.left = new TreeNode(3);
root.right = new TreeNode(6);
root.left.left = new TreeNode(2);
root.left.right = new TreeNode(4);
root.right.right = new TreeNode(7);

const target = 9;

console.log("User solution:", findTarget(root, target));
console.log("Optimized 1 (Inorder + Two Pointers):", findTargetOptimized1(root, target));
console.log("Optimized 2 (Hash Set + DFS):", findTargetOptimized2(root, target));

console.log();
console.log("5. KẾT LUẬN:");
console.log("✅ Solution của user HOẠT ĐỘNG ĐÚNG");
console.log("❌ Nhưng KHÔNG TỐI ƯU");
console.log("💡 Nên chọn Approach 2 (Hash Set + DFS) cho đơn giản");
console.log("💡 Hoặc Approach 1 (Inorder + Two Pointers) cho hiệu quả");