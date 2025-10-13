/**
 * So sánh Map vs Set trong solution của user
 */

// Solution gốc của user (dùng Map)
var findTargetWithMap = function(root, target) {
    const s = new Map();
    const nums = [];

    const converter = function (node) {
        if (!node) return;
        converter(node.left);
        nums.push(node.val);
        converter(node.right);
    }

    converter(root);
    
    for (let i = 0; i < nums.length; i++) {
        const d = target - nums[i];
        if (s.has(d)) {
            return true;
        }
        s.set(nums[i], i); // Lưu (value, index)
    }

    return false;
};

// Solution cải tiến của user (dùng Set)
var findTargetWithSet = function(root, target) {
    const s = new Set(); // Thay Map bằng Set
    const nums = [];

    const converter = function (node) {
        if (!node) return;
        converter(node.left);
        nums.push(node.val);
        converter(node.right);
    }

    converter(root);
    
    for (let i = 0; i < nums.length; i++) {
        const d = target - nums[i];
        if (s.has(d)) {
            return true;
        }
        s.add(nums[i]); // Thay set() bằng add()
    }

    return false;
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

console.log("=== SO SÁNH MAP vs SET ===");
console.log();

console.log("1. SOLUTION GỐC (Map):");
console.log("findTargetWithMap:", findTargetWithMap(root, target));
console.log();

console.log("2. SOLUTION CẢI TIẾN (Set):");
console.log("findTargetWithSet:", findTargetWithSet(root, target));
console.log();

console.log("3. PHÂN TÍCH CHI TIẾT:");
console.log();

console.log("✅ ƯU ĐIỂM KHI THAY MAP BẰNG SET:");
console.log("   - Đơn giản hơn: chỉ cần add() thay vì set(key, value)");
console.log("   - Rõ ràng hơn: chỉ lưu giá trị, không cần index");
console.log("   - Hiệu quả hơn: Set tối ưu cho việc kiểm tra tồn tại");
console.log("   - Ít memory hơn: không lưu index không cần thiết");
console.log();

console.log("❌ VẤN ĐỀ VẪN CÒN:");
console.log("   - Vẫn tạo mảng nums không cần thiết");
console.log("   - Vẫn dùng for loop thay vì two pointers");
console.log("   - Không tận dụng được tính chất BST");
console.log();

console.log("4. SO SÁNH PERFORMANCE:");
console.log();

// Đo thời gian thực thi
function measureTime(func, name) {
    const start = performance.now();
    const result = func(root, target);
    const end = performance.now();
    console.log(`${name}: ${result} (${(end - start).toFixed(4)}ms)`);
}

measureTime(findTargetWithMap, "Map version");
measureTime(findTargetWithSet, "Set version");

console.log();
console.log("5. KẾT LUẬN:");
console.log("✅ Thay Map bằng Set là CẢI TIẾN TỐT");
console.log("❌ Nhưng vẫn chưa tối ưu hoàn toàn");
console.log("💡 Nên xem xét thêm:");
console.log("   - Có cần tạo mảng nums không?");
console.log("   - Có thể dùng two pointers không?");
console.log("   - Có thể dùng DFS trực tiếp không?");