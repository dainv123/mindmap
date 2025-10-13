# DFS + Set có giải quyết hết bài toán về Tree không?

## 🎯 **Trả lời ngắn gọn: KHÔNG!**

**DFS + Set** chỉ giải quyết được một **phần** các bài toán về tree, không phải tất cả.

## 🔍 **Phân tích chi tiết:**

### **✅ DFS + Set GIẢI QUYẾT ĐƯỢC:**

#### **1. Bài toán tìm kiếm giá trị:**
```javascript
// Two Sum trong BST
function findTarget(root, target) {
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
```

#### **2. Bài toán kiểm tra tồn tại:**
```javascript
// Tìm node có giá trị x
function findNode(root, x) {
    const seen = new Set();
    
    function dfs(node) {
        if (!node) return false;
        if (node.val === x) return true;
        
        seen.add(node.val);
        return dfs(node.left) || dfs(node.right);
    }
    
    return dfs(root);
}
```

#### **3. Bài toán đếm số lượng:**
```javascript
// Đếm số node có giá trị chẵn
function countEvenNodes(root) {
    const seen = new Set();
    let count = 0;
    
    function dfs(node) {
        if (!node) return;
        if (node.val % 2 === 0) count++;
        
        seen.add(node.val);
        dfs(node.left);
        dfs(node.right);
    }
    
    dfs(root);
    return count;
}
```

### **❌ DFS + Set KHÔNG GIẢI QUYẾT ĐƯỢC:**

#### **1. Bài toán về cấu trúc tree:**
```javascript
// Tìm đường đi từ root đến leaf có tổng = k
// PHẢI quan tâm đến cấu trúc tree, không thể dùng Set
function hasPathSum(root, targetSum) {
    if (!root) return false;
    if (!root.left && !root.right) return root.val === targetSum;
    
    return hasPathSum(root.left, targetSum - root.val) || 
           hasPathSum(root.right, targetSum - root.val);
}
```

#### **2. Bài toán về mối quan hệ:**
```javascript
// Tìm Lowest Common Ancestor
// PHẢI quan tâm đến parent-child relationship
function lowestCommonAncestor(root, p, q) {
    if (!root || root === p || root === q) return root;
    
    const left = lowestCommonAncestor(root.left, p, q);
    const right = lowestCommonAncestor(root.right, p, q);
    
    if (left && right) return root;
    return left || right;
}
```

#### **3. Bài toán về level:**
```javascript
// Level Order Traversal
// PHẢI quan tâm đến level, không thể dùng Set
function levelOrder(root) {
    const result = [];
    const queue = [root];
    
    while (queue.length) {
        const levelSize = queue.length;
        const currentLevel = [];
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            currentLevel.push(node.val);
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        result.push(currentLevel);
    }
    
    return result;
}
```

#### **4. Bài toán về path:**
```javascript
// Tìm tất cả path từ root đến leaf
// PHẢI quan tâm đến đường đi, không thể dùng Set
function allPaths(root) {
    const result = [];
    
    function dfs(node, path) {
        if (!node) return;
        
        path.push(node.val);
        
        if (!node.left && !node.right) {
            result.push([...path]);
        }
        
        dfs(node.left, path);
        dfs(node.right, path);
        path.pop();
    }
    
    dfs(root, []);
    return result;
}
```

## 🎯 **Phân loại bài toán Tree:**

### **1. Bài toán về GIÁ TRỊ (DFS + Set OK):**
- Two Sum trong BST
- Tìm node có giá trị x
- Đếm số node thỏa mãn điều kiện
- Kiểm tra tồn tại giá trị

### **2. Bài toán về CẤU TRÚC (DFS + Set KHÔNG OK):**
- Path Sum
- Lowest Common Ancestor
- Tree Diameter
- Tree Height
- Tree Balance

### **3. Bài toán về LEVEL (BFS cần thiết):**
- Level Order Traversal
- Zigzag Traversal
- Right Side View
- Left Side View

### **4. Bài toán về PATH (DFS thuần túy):**
- All Paths from Root to Leaf
- Path with Maximum Sum
- Path with Target Sum

## 💡 **Kết luận:**

### **DFS + Set chỉ giải quyết được:**
- **Bài toán về giá trị** (value-based problems)
- **Bài toán tìm kiếm** (search problems)
- **Bài toán đếm** (counting problems)

### **DFS + Set KHÔNG giải quyết được:**
- **Bài toán về cấu trúc** (structure-based problems)
- **Bài toán về mối quan hệ** (relationship problems)
- **Bài toán về level** (level-based problems)
- **Bài toán về path** (path-based problems)

## 🎯 **Lời khuyên:**

1. **Hiểu rõ bài toán**: Có quan tâm đến cấu trúc tree không?
2. **Chọn approach phù hợp**: DFS + Set vs DFS thuần túy vs BFS
3. **Không cố gắng dùng DFS + Set cho mọi bài toán**
4. **Học thêm các pattern khác**: BFS, Recursive DFS, Iterative DFS

**Tóm lại: DFS + Set là một công cụ mạnh, nhưng không phải là "chìa khóa vạn năng" cho mọi bài toán tree!**