
   isInRepeatingPlaylist() {
    let move = this;

     const checker = new Set();
     

     let count=0;

    while(move && move.nextSong) {
      if (count !== checker.size) {
        return true;
      }

      
      count++;
      move = move.nextSong;
      checker.add(move)
    }

    return false
  }
  
  // isInRepeatingPlaylist() {
  //   let slow = this;
  //   let fast = this.nextSong;

  //   while(fast && fast.nextSong) {
  //     if (slow === fast) {
  //       return true;
  //     }

  //     slow = this.nextSong;

  //     fast = fast.nextSong.nextSong;
  //   }

  //   return false
  // }

/**
 * @param {number[]} numbers The array of numbers.
 * @param {number} sum The required target sum.
 * @return {number[]} An array of 2 indices. The indices of the two elements whose sum is equal to sum.
 * 
 * LƯU Ý: Hàm này chỉ trả về 1 CẶP SỐ ĐẦU TIÊN tìm thấy, không phải tất cả các cặp!
 */
function findTwoSum(numbers, sum) {
  const checker = new Map();
  
  for (let i = 0; i < numbers.length; i++) {
    const complement = sum - numbers[i];
    
    // Nếu tìm thấy complement, trả về cặp đầu tiên và DỪNG LẠI
    if (checker.has(complement)) {
      return [checker.get(complement), i];
    }
    
    checker.set(numbers[i], i);
  }
  
  return []; // Không tìm thấy cặp nào
}

// Ví dụ về output:
console.log("=== VÍ DỤ VỀ OUTPUT ===");

// Ví dụ 1: Tìm 2 số có tổng = 9
const numbers1 = [2, 7, 11, 15];
const sum1 = 9;
const result1 = findTwoSum(numbers1, sum1);
console.log(`Input: numbers = [${numbers1}], sum = ${sum1}`);
console.log(`Output: [${result1}]`);
console.log(`Giải thích: numbers[${result1[0]}] + numbers[${result1[1]}] = ${numbers1[result1[0]]} + ${numbers1[result1[1]]} = ${sum1}`);
console.log();

// Ví dụ 2: Tìm 2 số có tổng = 6
const numbers2 = [3, 2, 4];
const sum2 = 6;
const result2 = findTwoSum(numbers2, sum2);
console.log(`Input: numbers = [${numbers2}], sum = ${sum2}`);
console.log(`Output: [${result2}]`);
console.log(`Giải thích: numbers[${result2[0]}] + numbers[${result2[1]}] = ${numbers2[result2[0]]} + ${numbers2[result2[1]]} = ${sum2}`);
console.log();

// Ví dụ 3: Không tìm thấy
const numbers3 = [1, 2, 3];
const sum3 = 7;
const result3 = findTwoSum(numbers3, sum3);
console.log(`Input: numbers = [${numbers3}], sum = ${sum3}`);
console.log(`Output: [${result3}]`);
console.log(`Giải thích: Không có 2 số nào trong mảng có tổng = ${sum3}`);
console.log();

// Ví dụ 4: Có số trùng lặp
const numbers4 = [3, 3];
const sum4 = 6;
const result4 = findTwoSum(numbers4, sum4);
console.log(`Input: numbers = [${numbers4}], sum = ${sum4}`);
console.log(`Output: [${result4}]`);
console.log(`Giải thích: numbers[${result4[0]}] + numbers[${result4[1]}] = ${numbers4[result4[0]]} + ${numbers4[result4[1]]} = ${sum4}`);

// ===== PHÂN TÍCH HÀM isBalanced =====
console.log("\n=== PHÂN TÍCH HÀM isBalanced ===");

function isBalanced(parentheses) {
    let stack = [];
    let opening = new Set(['(', '[', '{']);
    let closing = new Set([')', ']', '}']);
    let pairs = {
        ')': '(',
        ']': '[',
        '}': '{'
    };

    for (let c of parentheses) {
        if (opening.has(c)) {
            stack.push(c);
        } else if (closing.has(c)) {
            if (stack.length === 0 || stack[stack.length - 1] !== pairs[c]) {
                return false;
            }
            stack.pop();
        }
    }

    return stack.length === 0;
}

// Test cases để kiểm tra các câu hỏi
console.log("1. Test với expression có toán tử:");
console.log("isBalanced('(3 + 5) * (2 - 4)') =", isBalanced('(3 + 5) * (2 - 4)')); // true
console.log("isBalanced('[3 + 5 x (4-1] - 39]') =", isBalanced('[3 + 5 x (4-1] - 39]')); // false

console.log("\n2. Test với chỉ có dấu ngoặc:");
console.log("isBalanced('()[]{}') =", isBalanced('()[]{}')); // true
console.log("isBalanced('([{}])') =", isBalanced('([{}])')); // true
console.log("isBalanced('([)]') =", isBalanced('([)]')); // false

console.log("\n3. Test với dấu ngoặc không cân bằng:");
console.log("isBalanced('(((') =", isBalanced('(((')); // false
console.log("isBalanced(')))') =", isBalanced(')))')); // false

// ===== PHÂN TÍCH CÁC VẤN ĐỀ TRONG HÀM isBalanced =====
console.log("\n=== CÁC VẤN ĐỀ TRONG HÀM isBalanced ===");

console.log("1. VẤN ĐỀ VỚI TÊN THAM SỐ:");
console.log("   - Tham số tên 'parentheses' nhưng thực tế nhận toàn bộ expression");
console.log("   - Nên đổi tên thành 'expression' hoặc 'str'");

console.log("\n2. VẤN ĐỀ VỚI LOGIC:");
console.log("   - Hàm chỉ kiểm tra dấu ngoặc, không validate expression");
console.log("   - Không kiểm tra syntax của toán tử, số, etc.");

console.log("\n3. VẤN ĐỀ VỚI EDGE CASES:");
console.log("   - Không xử lý string rỗng:");
console.log("   isBalanced('') =", isBalanced('')); // true - có thể không mong muốn

console.log("\n   - Không xử lý string chỉ có whitespace:");
console.log("   isBalanced('   ') =", isBalanced('   ')); // true

console.log("\n   - Không xử lý string có ký tự lạ:");
console.log("   isBalanced('@#$%') =", isBalanced('@#$%')); // true

console.log("\n4. VẤN ĐỀ VỚI PERFORMANCE:");
console.log("   - Tạo Set mới mỗi lần gọi hàm (có thể optimize)");

console.log("\n5. VẤN ĐỀ VỚI ERROR HANDLING:");
console.log("   - Không kiểm tra input có phải string không");
console.log("   - Không xử lý null/undefined");

// Test các edge cases
console.log("\n=== TEST EDGE CASES ===");
console.log("Empty string:", isBalanced(''));
console.log("Whitespace only:", isBalanced('   '));
console.log("Special chars only:", isBalanced('@#$%'));
console.log("Numbers only:", isBalanced('12345'));
console.log("Mixed valid:", isBalanced('(1+2)*[3-4]'));
console.log("Mixed invalid:", isBalanced('(1+2]*[3-4)'));

// ===== PHÂN TÍCH TỪNG OPTION CHI TIẾT =====
console.log("\n=== PHÂN TÍCH TỪNG OPTION ===");

console.log("OPTION 1: 'The function will both, validate an expression, and report the reason for any errors encountered.'");
console.log("❌ SAI - Phân tích:");
console.log("   - Hàm chỉ trả về true/false");
console.log("   - Không báo cáo lý do lỗi cụ thể");
console.log("   - Không validate toàn bộ expression, chỉ kiểm tra dấu ngoặc");
console.log("   - Ví dụ: isBalanced('(3+5)*2') =", isBalanced('(3+5)*2'), "nhưng không báo lý do gì");

console.log("\nOPTION 2: 'The function will return false for an expression having mathematical operators with different precedence.'");
console.log("❌ SAI - Phân tích:");
console.log("   - Hàm hoàn toàn bỏ qua toán tử và precedence");
console.log("   - Chỉ kiểm tra dấu ngoặc: (, [, {, ), ], }");
console.log("   - Ví dụ: isBalanced('(3+5)*2') =", isBalanced('(3+5)*2'), "→ true");
console.log("   - Ví dụ: isBalanced('3+5*2') =", isBalanced('3+5*2'), "→ true");
console.log("   - Cả hai đều true vì dấu ngoặc cân bằng");

console.log("\nOPTION 3: 'The function will work correctly if Set(s) are removed and the pairs object is used instead of them.'");
console.log("✅ ĐÚNG - Phân tích:");
console.log("   - Có thể thay thế Set bằng object lookup");
console.log("   - Ví dụ thay thế:");
console.log("   const opening = { '(': true, '[': true, '{': true };");
console.log("   const closing = { ')': true, ']': true, '}': true };");
console.log("   - Hoặc dùng if/else: if (c === '(' || c === '[' || c === '{')");
console.log("   - Logic vẫn hoạt động chính xác");

console.log("\nOPTION 4: 'Using if..else, instead of a Set and the pairs object to check for brackets in the loop reduces the number of code changes needed to handle new bracket types.'");
console.log("✅ ĐÚNG - Phân tích:");
console.log("   - Với Set: cần thêm vào 2 Set + 1 object");
console.log("   - Với if/else: chỉ cần thêm 1 điều kiện");
console.log("   - Ví dụ thêm dấu < >:");
console.log("   - Set: opening.add('<'), closing.add('>'), pairs['>'] = '<'");
console.log("   - if/else: chỉ cần || c === '<' || c === '>'");

console.log("\nOPTION 5: 'The function will work correctly if the expression is made up of numbers and mathematical operators.'");
console.log("✅ ĐÚNG - Phân tích:");
console.log("   - Hàm bỏ qua tất cả ký tự không phải dấu ngoặc");
console.log("   - Chỉ kiểm tra: (, [, {, ), ], }");
console.log("   - Ví dụ: isBalanced('(3+5)*2') =", isBalanced('(3+5)*2'), "→ true");
console.log("   - Ví dụ: isBalanced('(a+b)*c') =", isBalanced('(a+b)*c'), "→ true");
console.log("   - Cả hai đều hoạt động vì dấu ngoặc cân bằng");

console.log("\nOPTION 6: 'The function will iterate through the entire string for expressions like \"[3 + 5 x (4-1] - 39]\"'");
console.log("✅ ĐÚNG - Phân tích:");
console.log("   - Hàm duyệt qua toàn bộ chuỗi với for...of");
console.log("   - Bỏ qua các ký tự không phải dấu ngoặc");
console.log("   - Ví dụ: '[3 + 5 x (4-1] - 39]'");
console.log("   - Duyệt qua: [, 3, +, 5, x, (, 4, -, 1, ], -, 3, 9, ]");
console.log("   - Chỉ xử lý: [, (, ], ]");
console.log("   - Kết quả: isBalanced('[3 + 5 x (4-1] - 39]') =", isBalanced('[3 + 5 x (4-1] - 39]'), "→ false");

console.log("\n=== KẾT LUẬN ===");
console.log("Các option ĐÚNG: 3, 4, 5, 6");
console.log("Các option SAI: 1, 2");

// ===== GIẢI THÍCH VỀ PRECEDENCE =====
console.log("\n=== PRECEDENCE (THỨ TỰ ƯU TIÊN) ===");

console.log("1. PRECEDENCE LÀ GÌ?");
console.log("   - Thứ tự ưu tiên khi thực hiện các phép toán");
console.log("   - Quyết định phép nào được tính trước, phép nào sau");

console.log("\n2. THỨ TỰ ƯU TIÊN TRONG TOÁN HỌC:");
console.log("   1. Dấu ngoặc: () [] {}");
console.log("   2. Lũy thừa: ^ hoặc **");
console.log("   3. Nhân, chia: * / %");
console.log("   4. Cộng, trừ: + -");

console.log("\n3. VÍ DỤ VỀ PRECEDENCE:");
console.log("   Expression: 3 + 5 * 2");
console.log("   - Không có dấu ngoặc → theo precedence");
console.log("   - * có precedence cao hơn +");
console.log("   - Tính: 5 * 2 = 10, rồi 3 + 10 = 13");
console.log("   - Kết quả: 13");

console.log("\n   Expression: (3 + 5) * 2");
console.log("   - Có dấu ngoặc → tính trong ngoặc trước");
console.log("   - Tính: (3 + 5) = 8, rồi 8 * 2 = 16");
console.log("   - Kết quả: 16");

console.log("\n4. TẠI SAO OPTION 2 SAI?");
console.log("   - Hàm isBalanced() CHỈ kiểm tra dấu ngoặc");
console.log("   - KHÔNG quan tâm đến precedence của toán tử");
console.log("   - Ví dụ:");
console.log("   isBalanced('3+5*2') =", isBalanced('3+5*2'), "→ true");
console.log("   isBalanced('(3+5)*2') =", isBalanced('(3+5)*2'), "→ true");
console.log("   - Cả hai đều true vì dấu ngoặc cân bằng");
console.log("   - Hàm KHÔNG phân biệt precedence khác nhau");

console.log("\n5. VÍ DỤ KHÁC VỀ PRECEDENCE:");
console.log("   Expression: 2 + 3 * 4 - 1");
console.log("   - Thứ tự tính: 3 * 4 = 12, 2 + 12 = 14, 14 - 1 = 13");
console.log("   - Kết quả: 13");

console.log("\n   Expression: (2 + 3) * (4 - 1)");
console.log("   - Thứ tự tính: (2 + 3) = 5, (4 - 1) = 3, 5 * 3 = 15");
console.log("   - Kết quả: 15");

console.log("\n6. TRONG LẬP TRÌNH:");
console.log("   - JavaScript: *, /, % có precedence cao hơn +, -");
console.log("   - Python: Tương tự JavaScript");
console.log("   - C/C++: Tương tự");

console.log("\n7. TẠI SAO CẦN PRECEDENCE?");
console.log("   - Tránh nhầm lẫn khi viết expression");
console.log("   - Đảm bảo tính toán đúng");
console.log("   - Chuẩn hóa cách đọc code");