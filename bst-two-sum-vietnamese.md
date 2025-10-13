# Bài Toán: Two Sum trong Binary Search Tree

## 📝 **Mô tả bài toán**
Cho root của một Binary Search Tree (BST) và một số nguyên k, trả về true nếu tồn tại hai phần tử trong BST có tổng bằng k, ngược lại trả về false.

## 🎯 **Ví dụ**
```
BST: [5,3,6,2,4,null,7]
       5
      / \
     3   6
    / \   \
   2   4   7

k = 9 → true (vì 2+7=9, 3+6=9, hoặc 4+5=9)
k = 28 → false (không có cặp nào có tổng = 28)
```

## 🔧 **4 Pattern Giải Quyết**

### **Pattern 1: Inorder Traversal + Two Pointers** ⭐
```javascript
// Ý tưởng: Chuyển BST thành mảng đã sắp xếp, dùng two pointers
// Thời gian: O(n), Không gian: O(n)

function findTarget1(root, k) {
    const values = [];
    
    // Duyệt inorder để có mảng đã sắp xếp
    function inorder(node) {
        if (!node) return;
        inorder(node.left);
        values.push(node.val);
        inorder(node.right);
    }
    
    inorder(root);
    
    // Two pointers từ hai đầu
    let left = 0;
    let right = values.length - 1;
    
    while (left < right) {
        const sum = values[left] + values[right];
        if (sum === k) return true;
        else if (sum < k) left++;
        else right--;
    }
    
    return false;
}
```

**Khi nào dùng**: Khi cần duyệt theo thứ tự đã sắp xếp
**Ưu điểm**: Dễ hiểu, tận dụng tính chất BST
**Nhược điểm**: Tốn không gian O(n)

### **Pattern 2: Hash Set + DFS** ⭐⭐⭐ (Phổ biến nhất)
```javascript
// Ý tưởng: Dùng Set lưu các giá trị đã thấy, kiểm tra complement
// Thời gian: O(n), Không gian: O(n)

function findTarget2(root, k) {
    const seen = new Set();
    
    function dfs(node) {
        if (!node) return false;
        
        const complement = k - node.val;
        if (seen.has(complement)) {
            return true; // Tìm thấy cặp!
        }
        
        seen.add(node.val);
        
        return dfs(node.left) || dfs(node.right);
    }
    
    return dfs(root);
}
```

**Khi nào dùng**: Giải pháp tổng quát, dễ hiểu nhất
**Ưu điểm**: Đơn giản, hoạt động với mọi binary tree
**Nhược điểm**: Tốn không gian O(n)

### **Pattern 3: BST Iterator + Two Pointers** ⭐⭐
```javascript
// Ý tưởng: Dùng 2 iterator duyệt ngược chiều (tăng dần + giảm dần)
// Thời gian: O(n), Không gian: O(h) - chiều cao cây

class BSTIterator {
    constructor(root, reverse = false) {
        this.stack = [];
        this.reverse = reverse;
        this.pushAll(root);
    }
    
    pushAll(node) {
        while (node) {
            this.stack.push(node);
            node = this.reverse ? node.right : node.left;
        }
    }
    
    next() {
        const node = this.stack.pop();
        this.pushAll(this.reverse ? node.left : node.right);
        return node.val;
    }
}

function findTarget3(root, k) {
    const leftIterator = new BSTIterator(root, false);  // tăng dần
    const rightIterator = new BSTIterator(root, true);  // giảm dần
    
    let left = leftIterator.next();
    let right = rightIterator.next();
    
    while (left < right) {
        const sum = left + right;
        if (sum === k) return true;
        else if (sum < k) left = leftIterator.next();
        else right = rightIterator.next();
    }
    
    return false;
}
```

**Khi nào dùng**: Khi cần tiết kiệm không gian
**Ưu điểm**: Chỉ tốn O(h) không gian, tận dụng tính chất BST
**Nhược điểm**: Phức tạp hơn, cần implement iterator

### **Pattern 4: Recursive + Set (Tối ưu)** ⭐
```javascript
// Ý tưởng: Dùng đệ quy với Set, thoát sớm khi tìm thấy
// Thời gian: O(n), Không gian: O(n)

function findTarget4(root, k) {
    const seen = new Set();
    
    function find(node) {
        if (!node) return false;
        
        if (seen.has(k - node.val)) {
            return true; // Tìm thấy ngay!
        }
        
        seen.add(node.val);
        
        return find(node.left) || find(node.right);
    }
    
    return find(root);
}
```

**Khi nào dùng**: Khi muốn code đệ quy sạch sẽ
**Ưu điểm**: Code ngắn gọn, thoát sớm khi tìm thấy
**Nhược điểm**: Vẫn tốn O(n) không gian

## 🎯 **Chiến lược Phỏng vấn**

### **Bước 1: Hiểu bài toán**
- Xác định input/output
- Phân tích ví dụ
- Xác định constraints

### **Bước 2: Đưa ra giải pháp đơn giản**
- Bắt đầu với Pattern 2 (Hash Set + DFS)
- Giải thích ý tưởng: "Với mỗi node, tôi kiểm tra xem có số nào trong Set có tổng bằng k không"

### **Bước 3: Tối ưu hóa**
- Nếu cần tiết kiệm không gian → Pattern 3 (BST Iterator)
- Nếu cần duyệt theo thứ tự → Pattern 1 (Inorder + Two Pointers)

### **Bước 4: Phân tích độ phức tạp**
- **Thời gian**: O(n) - phải duyệt qua tất cả nodes
- **Không gian**: O(n) hoặc O(h) tùy approach

## 🔍 **Các Pattern Quan Trọng**

### **1. BST Properties**
- Left < Root < Right
- Inorder traversal cho mảng đã sắp xếp
- Có thể duyệt theo 2 chiều

### **2. Two Sum Pattern**
- Kiểm tra complement trước khi thêm vào data structure
- `if (set.has(k - current)) return true;`

### **3. Space vs Time Trade-off**
- Iterator approach: O(h) space vs O(n) space
- Chọn dựa trên constraints

### **4. Early Termination**
- Dừng ngay khi tìm thấy solution
- `return dfs(left) || dfs(right);`

## 📊 **So sánh các Pattern**

| Pattern | Thời gian | Không gian | Độ phức tạp | Khi nào dùng |
|---------|-----------|------------|-------------|--------------|
| Inorder + Two Pointers | O(n) | O(n) | Trung bình | Cần duyệt theo thứ tự |
| Hash Set + DFS | O(n) | O(n) | Dễ | Phỏng vấn, giải pháp chung |
| BST Iterator | O(n) | O(h) | Khó | Tiết kiệm không gian |
| Recursive + Set | O(n) | O(n) | Dễ | Code đệ quy sạch |

## 🎯 **Kết luận**

- **Cho phỏng vấn**: Bắt đầu với Pattern 2, sau đó tối ưu
- **Cho production**: Chọn dựa trên constraints về không gian
- **Cho học tập**: Hiểu tất cả 4 pattern để linh hoạt áp dụng

**Lưu ý**: Tất cả 4 pattern đều có độ phức tạp thời gian O(n) vì phải duyệt qua tất cả nodes. Sự khác biệt chính là về không gian và cách tận dụng tính chất BST.