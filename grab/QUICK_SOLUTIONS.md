# ⚡ Quick Solutions - Grab Interview

## Copy-paste ready solutions for actual interview questions

---

## 1️⃣ Frontend: Bar Chart (15 phút)

### Core Logic
```jsx
const BarChart = () => {
  const [values, setValues] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [inputLabel, setInputLabel] = useState('');

  const handleAddValue = (e) => {
    e.preventDefault();
    const value = parseFloat(inputValue);
    
    if (!inputLabel.trim() || isNaN(value) || value <= 0) return;

    setValues([...values, { label: inputLabel, value }]);
    setInputValue('');
    setInputLabel('');
  };

  const total = values.reduce((sum, item) => sum + item.value, 0);
  const getPercentage = (value) => {
    if (total === 0) return 0;
    return ((value / total) * 100).toFixed(2);
  };

  return (
    <div>
      {/* Input Form */}
      <form onSubmit={handleAddValue}>
        <input
          type="text"
          placeholder="Label"
          value={inputLabel}
          onChange={(e) => setInputLabel(e.target.value)}
        />
        <input
          type="number"
          placeholder="Value"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {/* Bar Chart */}
      {values.map((item, index) => {
        const percentage = getPercentage(item.value);
        return (
          <div key={index}>
            <span>{item.label}: {percentage}%</span>
            <div style={{ 
              width: `${percentage}%`, 
              height: '30px', 
              backgroundColor: '#00b14f' 
            }} />
          </div>
        );
      })}
    </div>
  );
};
```

### Key Points
- ✅ State management: `values`, `inputValue`, `inputLabel`
- ✅ Calculate total: `reduce()`
- ✅ Calculate percentage: `(value / total) * 100`
- ✅ Render bars: `width: ${percentage}%`

---

## 2️⃣ Backend: Valid Parentheses (10 phút)

### Solution
```javascript
function isValid(s) {
  // Edge case: odd length
  if (s.length % 2 !== 0) return false;

  const stack = [];
  const pairs = {
    ')': '(',
    '}': '{',
    ']': '['
  };

  for (let char of s) {
    if (char in pairs) {
      // Closing bracket
      if (stack.length === 0 || stack.pop() !== pairs[char]) {
        return false;
      }
    } else {
      // Opening bracket
      stack.push(char);
    }
  }

  return stack.length === 0;
}
```

### TypeScript Version
```typescript
function isValid(s: string): boolean {
  if (s.length % 2 !== 0) return false;

  const stack: string[] = [];
  const pairs: Record<string, string> = {
    ')': '(', '}': '{', ']': '['
  };

  for (const char of s) {
    if (char in pairs) {
      const top = stack.pop();
      if (top !== pairs[char]) return false;
    } else {
      stack.push(char);
    }
  }

  return stack.length === 0;
}
```

### Test Cases
```javascript
console.log(isValid("()"));        // true
console.log(isValid("()[]{}"));    // true
console.log(isValid("(]"));        // false
console.log(isValid("([)]"));      // false
console.log(isValid("{[]}"));      // true
```

### Key Points
- ✅ Use **Stack** for matching
- ✅ Opening bracket → **push**
- ✅ Closing bracket → **check & pop**
- ✅ Valid if stack is **empty** at end
- ✅ Time: O(n), Space: O(n)

---

## 🎯 Interview Approach

### Bar Chart
1. **Clarify**: Input format? Multiple values? Display type?
2. **Plan**: State structure → Calculate logic → Render
3. **Code**: Form → State updates → Chart display
4. **Test**: Empty data, single value, multiple values
5. **Enhance**: Animation, colors, responsive

### Valid Parentheses
1. **Clarify**: Only these 3 bracket types? Empty string valid?
2. **Explain**: Stack approach - why it works
3. **Code**: Edge cases first → Main logic → Return
4. **Walkthrough**: Example "{[]}" step-by-step
5. **Complexity**: Time O(n), Space O(n)

---

## 💬 What to Say

### Frontend
```
"I'll create a React component with state to manage input values.
I'll calculate percentages by dividing each value by the total.
For the bar chart, I'll use CSS width property based on percentage.
I'll handle edge cases like empty data and zero total."
```

### Backend
```
"This is a classic stack problem. 
For each opening bracket, I push to stack.
For closing brackets, I check if the top of stack matches.
If all brackets match and stack is empty, the string is valid.
Time complexity is O(n), space is O(n) in worst case."
```

---

## 🚀 Pro Tips

### Frontend
- Start with simple version, then add features
- Mention Chart.js as alternative
- Think about accessibility
- Handle negative numbers
- Add remove/clear functionality

### Backend
- Draw the stack on paper/whiteboard
- Walkthrough with example
- Mention early return optimization
- Consider edge cases upfront
- Suggest variations (find invalid position)

---

## ⏱️ Time Management

**Bar Chart** (30-40 min total):
- 5 min: Clarify & plan
- 15 min: Core functionality
- 10 min: Styling & polish
- 5 min: Test & explain

**Valid Parentheses** (15-20 min total):
- 2 min: Clarify & explain approach
- 8 min: Code solution
- 3 min: Test cases
- 2 min: Complexity analysis

---

## 📝 Mental Checklist

Before submitting code:

**Bar Chart**:
- [ ] Can add new values
- [ ] Percentages sum to 100%
- [ ] Handles empty data
- [ ] Handles zero total
- [ ] Visual display works

**Valid Parentheses**:
- [ ] Handles empty string
- [ ] Handles odd length
- [ ] All test cases pass
- [ ] Edge cases covered
- [ ] Stack is used correctly

---

Good luck! 🍀

