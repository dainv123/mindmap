/**
 * Phân tích solution cải tiến của user
 */

// Solution cải tiến của user
var findTargetImproved = function(root, target) {
    const s = new Set();
    const nums = [];
    let flag = false;

    const converter = function (node) {
        if (!node) return;
        converter(node.left);
        
        // Xử lý logic Two Sum ngay trong quá trình duyệt
        const d = target - node.val;
        console.log("Checking complement:", d, "for node:", node.val);
        
        if (s.has(d)) {
            console.log("Found pair:", d, "+", node.val, "=", target);
            flag = true;
        }
        s.add(node.val);
        console.log("Added to set:", node.val, "Set:", Array.from(s));

        converter(node.right);
    }

    converter(root);
    return flag;
};

// Test với BST: [5,3,6,2,4,null,7], target = 9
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

console.log("=== PHÂN TÍCH SOLUTION CẢI TIẾN ===");
console.log();

console.log("1. APPROACH: DFS + Set trực tiếp");
console.log("✅ Đây là approach RẤT TỐT!");
console.log("   - Không cần tạo mảng nums");
console.log("   - Xử lý Two Sum ngay trong quá trình duyệt");
console.log("   - Tận dụng được tính chất BST");
console.log();

console.log("2. TRACE QUA VÍ DỤ:");
console.log("BST: [5,3,6,2,4,null,7], target = 9");
console.log();

const result = findTargetImproved(root, target);
console.log();
console.log("Kết quả:", result);
console.log();

console.log("3. PHÂN TÍCH CHI TIẾT:");
console.log();

console.log("✅ ƯU ĐIỂM:");
console.log("   - Không cần tạo mảng nums (tiết kiệm memory)");
console.log("   - Xử lý trực tiếp trong quá trình duyệt");
console.log("   - Code ngắn gọn và hiệu quả");
console.log("   - Tận dụng được tính chất BST");
console.log();

console.log("❌ VẤN ĐỀ NHỎ:");
console.log("   - Dùng flag thay vì return trực tiếp");
console.log("   - Vẫn duyệt hết tree ngay cả khi đã tìm thấy");
console.log("   - Có thể tối ưu hơn");
console.log();

console.log("4. SO SÁNH VỚI CÁC APPROACH KHÁC:");
console.log();

// Approach 1: Inorder + Two Pointers
function findTarget1(root, target) {
    const nums = [];
    
    function inorder(node) {
        if (!node) return;
        inorder(node.left);
        nums.push(node.val);
        inorder(node.right);
    }
    
    inorder(root);
    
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

// Approach 2: DFS + Set (tối ưu)
function findTarget2(root, target) {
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

console.log("Approach 1 (Inorder + Two Pointers):", findTarget1(root, target));
console.log("Approach 2 (DFS + Set tối ưu):", findTarget2(root, target));
console.log("Your approach (DFS + Set + flag):", result);
console.log();

console.log("5. KẾT LUẬN:");
console.log("✅ Solution của bạn RẤT TỐT!");
console.log("✅ Đã loại bỏ được mảng nums");
console.log("✅ Xử lý trực tiếp trong quá trình duyệt");
console.log("💡 Có thể tối ưu thêm bằng cách return trực tiếp");
console.log("💡 Nhưng về cơ bản đã rất tốt rồi!");