# DFS (Depth-First Search) - Tìm kiếm theo chiều sâu

## 🎯 **DFS là gì?**

**DFS = Depth-First Search** = Tìm kiếm theo chiều sâu

- **Ý tưởng**: Đi sâu vào một nhánh trước khi quay lại thử nhánh khác
- **Cách hoạt động**: Như đi vào một đường hầm, đi đến cuối cùng rồi mới quay lại

## 🌳 **Ví dụ với BST:**

```
       5
      / \
     3   6
    / \   \
   2   4   7
```

### **Thứ tự DFS:**
1. **5** (root)
2. **3** (left của 5)
3. **2** (left của 3)
4. **4** (right của 3) - quay lại từ 2
5. **6** (right của 5) - quay lại từ 3
6. **7** (right của 6)

**Kết quả**: [5, 3, 2, 4, 6, 7]

## 🔧 **3 Cách implement DFS:**

### **1. Preorder (Root → Left → Right)**
```javascript
function preorder(node) {
    if (!node) return;
    
    console.log(node.val);  // Xử lý root trước
    preorder(node.left);    // Sau đó left
    preorder(node.right);   // Cuối cùng right
}

// Kết quả: [5, 3, 2, 4, 6, 7]
```

### **2. Inorder (Left → Root → Right)**
```javascript
function inorder(node) {
    if (!node) return;
    
    inorder(node.left);     // Xử lý left trước
    console.log(node.val);  // Sau đó root
    inorder(node.right);    // Cuối cùng right
}

// Kết quả: [2, 3, 4, 5, 6, 7] - ĐÃ SẮP XẾP!
```

### **3. Postorder (Left → Right → Root)**
```javascript
function postorder(node) {
    if (!node) return;
    
    postorder(node.left);   // Xử lý left trước
    postorder(node.right);  // Sau đó right
    console.log(node.val);  // Cuối cùng root
}

// Kết quả: [2, 4, 3, 7, 6, 5]
```

## 🎯 **DFS trong bài toán Two Sum:**

```javascript
function findTarget(root, target) {
    const seen = new Set();
    
    function dfs(node) {
        if (!node) return false;
        
        // Kiểm tra complement trước
        const complement = target - node.val;
        if (seen.has(complement)) {
            return true; // Tìm thấy!
        }
        
        // Thêm giá trị hiện tại vào set
        seen.add(node.val);
        
        // DFS tiếp: left hoặc right
        return dfs(node.left) || dfs(node.right);
    }
    
    return dfs(root);
}
```

## 🔍 **Trace qua ví dụ:**

```
BST: [5,3,6,2,4,null,7], target = 9

DFS trace:
1. Node 5: complement = 9-5=4, Set={}, chưa có 4 → thêm 5
2. Node 3: complement = 9-3=6, Set={5}, chưa có 6 → thêm 3
3. Node 2: complement = 9-2=7, Set={5,3}, chưa có 7 → thêm 2
4. Node 4: complement = 9-4=5, Set={5,3,2}, có 5! → return true
```

## 🆚 **DFS vs BFS:**

### **DFS (Depth-First Search):**
```javascript
// Dùng Stack (recursive hoặc explicit stack)
function dfs(node) {
    if (!node) return;
    // Xử lý node
    dfs(node.left);
    dfs(node.right);
}
```

### **BFS (Breadth-First Search):**
```javascript
// Dùng Queue
function bfs(root) {
    const queue = [root];
    
    while (queue.length) {
        const node = queue.shift();
        // Xử lý node
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
    }
}
```

## 🎯 **Khi nào dùng DFS?**

### **✅ Dùng DFS khi:**
- Tìm kiếm trong tree
- Duyệt tất cả nodes
- Tìm path từ root đến leaf
- **Two Sum trong BST** (như bài toán của bạn)

### **❌ Không dùng DFS khi:**
- Cần tìm shortest path
- Cần duyệt theo level
- Tree rất sâu (có thể stack overflow)

## 💡 **Tóm tắt:**

**DFS = Đi sâu vào một nhánh trước khi quay lại**

- **Preorder**: Root → Left → Right
- **Inorder**: Left → Root → Right (cho BST → mảng đã sắp xếp)
- **Postorder**: Left → Right → Root

**Trong bài Two Sum**: Dùng DFS để duyệt tất cả nodes và kiểm tra complement!