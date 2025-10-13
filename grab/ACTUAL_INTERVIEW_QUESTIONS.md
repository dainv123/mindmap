# 🎯 Actual Grab Interview Questions & Solutions

## Based on real interview experience

---

## 1. Frontend Coding: Bar Chart from User Input

### Problem
Tạo một component nhận user input (các giá trị) và hiển thị bar chart dựa trên percentages.

**Requirements**:
- User có thể input multiple values
- Tính percentage cho mỗi value
- Display dưới dạng bar chart
- Responsive và có animation

### Solution - React Implementation

```jsx
import React, { useState } from 'react';
import './BarChart.css';

const BarChart = () => {
  const [values, setValues] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [inputLabel, setInputLabel] = useState('');

  // Add new value
  const handleAddValue = (e) => {
    e.preventDefault();
    
    const value = parseFloat(inputValue);
    
    if (!inputLabel.trim() || isNaN(value) || value <= 0) {
      alert('Please enter valid label and value');
      return;
    }

    setValues([...values, { label: inputLabel, value }]);
    setInputValue('');
    setInputLabel('');
  };

  // Remove value
  const handleRemoveValue = (index) => {
    setValues(values.filter((_, i) => i !== index));
  };

  // Calculate total
  const total = values.reduce((sum, item) => sum + item.value, 0);

  // Calculate percentage for each value
  const getPercentage = (value) => {
    if (total === 0) return 0;
    return ((value / total) * 100).toFixed(2);
  };

  return (
    <div className="bar-chart-container">
      <h1>Interactive Bar Chart</h1>

      {/* Input Form */}
      <form onSubmit={handleAddValue} className="input-form">
        <input
          type="text"
          placeholder="Label (e.g., Product A)"
          value={inputLabel}
          onChange={(e) => setInputLabel(e.target.value)}
          className="input-field"
        />
        <input
          type="number"
          placeholder="Value (e.g., 100)"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="input-field"
          step="0.01"
        />
        <button type="submit" className="add-button">
          Add Value
        </button>
      </form>

      {/* Bar Chart Display */}
      {values.length > 0 && (
        <div className="chart-wrapper">
          <h2>Chart ({values.length} items, Total: {total.toFixed(2)})</h2>
          
          <div className="chart">
            {values.map((item, index) => {
              const percentage = getPercentage(item.value);
              
              return (
                <div key={index} className="bar-container">
                  <div className="bar-label">
                    <span className="label-text">{item.label}</span>
                    <span className="label-value">
                      {item.value} ({percentage}%)
                    </span>
                  </div>
                  
                  <div className="bar-wrapper">
                    <div
                      className="bar"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: getColor(index)
                      }}
                    >
                      <span className="bar-percentage">{percentage}%</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleRemoveValue(index)}
                    className="remove-button"
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="summary">
            <p>Total: {total.toFixed(2)}</p>
            <p>Average: {(total / values.length).toFixed(2)}</p>
          </div>
        </div>
      )}

      {values.length === 0 && (
        <div className="empty-state">
          <p>No data yet. Add values to see the chart!</p>
        </div>
      )}
    </div>
  );
};

// Helper function for colors
const getColor = (index) => {
  const colors = [
    '#00b14f', // Grab green
    '#3b82f6', // Blue
    '#f59e0b', // Orange
    '#ef4444', // Red
    '#8b5cf6', // Purple
    '#ec4899', // Pink
    '#14b8a6', // Teal
    '#f97316'  // Dark orange
  ];
  return colors[index % colors.length];
};

export default BarChart;
```

### CSS (BarChart.css)

```css
.bar-chart-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

h1 {
  text-align: center;
  color: #00b14f;
  margin-bottom: 30px;
}

/* Input Form */
.input-form {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.input-field {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.input-field:focus {
  border-color: #00b14f;
}

.add-button {
  padding: 12px 24px;
  background: #00b14f;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.add-button:hover {
  background: #009940;
}

/* Chart */
.chart-wrapper {
  margin-top: 30px;
}

.chart-wrapper h2 {
  margin-bottom: 20px;
  color: #333;
  font-size: 18px;
}

.chart {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.bar-container {
  display: flex;
  align-items: center;
  gap: 12px;
}

.bar-label {
  min-width: 200px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.label-text {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.label-value {
  font-size: 12px;
  color: #666;
}

.bar-wrapper {
  flex: 1;
  height: 40px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
  position: relative;
}

.bar {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 10px;
  transition: width 0.5s ease-out;
  animation: slideIn 0.5s ease-out;
  position: relative;
}

@keyframes slideIn {
  from {
    width: 0;
  }
}

.bar-percentage {
  color: white;
  font-weight: 600;
  font-size: 12px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.remove-button {
  width: 32px;
  height: 32px;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.remove-button:hover {
  background: #dc2626;
}

/* Summary */
.summary {
  margin-top: 24px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
  display: flex;
  gap: 24px;
}

.summary p {
  margin: 0;
  font-weight: 600;
  color: #333;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

/* Responsive */
@media (max-width: 640px) {
  .input-form {
    flex-direction: column;
  }

  .bar-container {
    flex-wrap: wrap;
  }

  .bar-label {
    min-width: 100%;
  }
}
```

### Alternative: Using Chart Library (Chart.js)

```jsx
import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const BarChartWithLibrary = () => {
  const [values, setValues] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [inputLabel, setInputLabel] = useState('');

  const handleAddValue = (e) => {
    e.preventDefault();
    const value = parseFloat(inputValue);
    
    if (!inputLabel.trim() || isNaN(value) || value <= 0) {
      alert('Please enter valid label and value');
      return;
    }

    setValues([...values, { label: inputLabel, value }]);
    setInputValue('');
    setInputLabel('');
  };

  // Calculate percentages
  const total = values.reduce((sum, item) => sum + item.value, 0);
  const percentages = values.map(item => 
    total > 0 ? ((item.value / total) * 100).toFixed(2) : 0
  );

  // Chart data
  const chartData = {
    labels: values.map(item => item.label),
    datasets: [
      {
        label: 'Percentage (%)',
        data: percentages,
        backgroundColor: [
          'rgba(0, 177, 79, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(139, 92, 246, 0.8)',
        ],
        borderColor: [
          'rgba(0, 177, 79, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(139, 92, 246, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Percentage Distribution',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.parsed.y}% (Value: ${values[context.dataIndex].value})`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        }
      },
    },
  };

  return (
    <div className="bar-chart-container">
      <h1>Bar Chart with Chart.js</h1>

      <form onSubmit={handleAddValue} className="input-form">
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
          step="0.01"
        />
        <button type="submit">Add Value</button>
      </form>

      {values.length > 0 ? (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <Bar data={chartData} options={chartOptions} />
        </div>
      ) : (
        <p style={{ textAlign: 'center' }}>Add values to see the chart</p>
      )}
    </div>
  );
};

export default BarChartWithLibrary;
```

---

## 2. Backend Coding: Valid Parentheses

### Problem
Given a string containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

**Examples**:
```
Input: s = "()"
Output: true

Input: s = "()[]{}"
Output: true

Input: s = "(]"
Output: false

Input: s = "([)]"
Output: false

Input: s = "{[]}"
Output: true
```

### Solution 1: Stack Approach (Optimal)

```javascript
/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
  // Edge case: odd length string can't be valid
  if (s.length % 2 !== 0) {
    return false;
  }

  const stack = [];
  const pairs = {
    ')': '(',
    '}': '{',
    ']': '['
  };

  for (let char of s) {
    // If it's a closing bracket
    if (char in pairs) {
      // Check if stack is empty or top doesn't match
      if (stack.length === 0 || stack[stack.length - 1] !== pairs[char]) {
        return false;
      }
      // Pop the matching opening bracket
      stack.pop();
    } else {
      // It's an opening bracket, push to stack
      stack.push(char);
    }
  }

  // Valid if stack is empty (all brackets matched)
  return stack.length === 0;
}

// Test cases
console.log(isValid("()"));        // true
console.log(isValid("()[]{}"));    // true
console.log(isValid("(]"));        // false
console.log(isValid("([)]"));      // false
console.log(isValid("{[]}"));      // true
console.log(isValid(""));          // true
console.log(isValid("("));         // false
```

### Solution 2: TypeScript with Better Type Safety

```typescript
function isValid(s: string): boolean {
  // Early return for odd length
  if (s.length % 2 !== 0) {
    return false;
  }

  const stack: string[] = [];
  const pairs: Record<string, string> = {
    ')': '(',
    '}': '{',
    ']': '['
  };

  for (const char of s) {
    if (char in pairs) {
      // Closing bracket
      const top = stack.pop();
      if (top !== pairs[char]) {
        return false;
      }
    } else {
      // Opening bracket
      stack.push(char);
    }
  }

  return stack.length === 0;
}

// Test cases
const testCases: [string, boolean][] = [
  ["()", true],
  ["()[]{}", true],
  ["(]", false],
  ["([)]", false],
  ["{[]}", true],
  ["", true],
  ["(", false],
  ["))", false],
  ["((", false],
  ["(())", true],
  ["((()))", true],
  ["((()", false],
];

testCases.forEach(([input, expected]) => {
  const result = isValid(input);
  console.log(
    `Input: "${input}" | Expected: ${expected} | Got: ${result} | ${
      result === expected ? '✅' : '❌'
    }`
  );
});
```

### Complexity Analysis

**Time Complexity**: O(n)
- We iterate through the string once
- Each operation (push/pop) is O(1)

**Space Complexity**: O(n)
- In the worst case (all opening brackets), stack size = n
- Example: "(((((((" requires stack of size 7

### Step-by-step Walkthrough

Example: `s = "{[()]}"`

```
Step 1: char = '{'
  - Opening bracket → push to stack
  - stack = ['{']

Step 2: char = '['
  - Opening bracket → push to stack
  - stack = ['{', '[']

Step 3: char = '('
  - Opening bracket → push to stack
  - stack = ['{', '[', '(']

Step 4: char = ')'
  - Closing bracket
  - pairs[')'] = '('
  - stack.pop() = '(' → matches!
  - stack = ['{', '[']

Step 5: char = ']'
  - Closing bracket
  - pairs[']'] = '['
  - stack.pop() = '[' → matches!
  - stack = ['{']

Step 6: char = '}'
  - Closing bracket
  - pairs['}'] = '{'
  - stack.pop() = '{' → matches!
  - stack = []

Result: stack.length === 0 → true ✅
```

### Common Edge Cases

```javascript
// Edge cases to consider
const edgeCases = [
  ["", true],           // Empty string is valid
  ["(", false],         // Single opening bracket
  [")", false],         // Single closing bracket
  ["))", false],        // Multiple closing without opening
  ["((", false],        // Multiple opening without closing
  ["(())", true],       // Nested valid
  ["((()))", true],     // Multiple nested valid
  ["((()", false],      // Unbalanced nested
  ["(){}[]", true],     // Multiple types
  ["([{}])", true],     // Mixed nested
  ["([)]", false],      // Wrong order
  ["{[}]", false],      // Interleaved wrong
];
```

### Alternative Solution: Replace Method (Not Recommended)

```javascript
// Less efficient but intuitive
function isValidReplace(s) {
  while (s.includes('()') || s.includes('{}') || s.includes('[]')) {
    s = s.replace('()', '').replace('{}', '').replace('[]', '');
  }
  return s.length === 0;
}

// Time Complexity: O(n²) - worse than stack approach
// Not recommended for interviews
```

### Follow-up Questions You Might Get

**Q1: What if we want to return the position of the first invalid bracket?**

```javascript
function findInvalidPosition(s) {
  const stack = [];
  const pairs = { ')': '(', '}': '{', ']': '[' };

  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    
    if (char in pairs) {
      if (stack.length === 0 || stack[stack.length - 1].char !== pairs[char]) {
        return i; // Position of invalid closing bracket
      }
      stack.pop();
    } else {
      stack.push({ char, index: i });
    }
  }

  // If stack not empty, return position of first unmatched opening bracket
  return stack.length > 0 ? stack[0].index : -1;
}

console.log(findInvalidPosition("(]"));    // 1
console.log(findInvalidPosition("([)]"));  // 3
console.log(findInvalidPosition("(("));    // 0
```

**Q2: What if we want to support other bracket types like `<>`?**

```javascript
function isValidExtended(s) {
  const stack = [];
  const pairs = {
    ')': '(',
    '}': '{',
    ']': '[',
    '>': '<'  // Add new bracket type
  };

  for (let char of s) {
    if (char in pairs) {
      if (stack.length === 0 || stack.pop() !== pairs[char]) {
        return false;
      }
    } else if (Object.values(pairs).includes(char)) {
      stack.push(char);
    }
    // Ignore other characters
  }

  return stack.length === 0;
}
```

---

## 🎯 Interview Tips

### For Frontend (Bar Chart)

**What interviewer looks for**:
1. ✅ Component structure and organization
2. ✅ State management (useState)
3. ✅ Event handling
4. ✅ Data transformation (calculating percentages)
5. ✅ Styling and responsiveness
6. ✅ Edge case handling (empty data, zero total)

**Extra points**:
- Animation on bar display
- Responsive design
- Accessibility (ARIA labels)
- Error handling
- TypeScript typing

### For Backend (Valid Parentheses)

**What interviewer looks for**:
1. ✅ Understanding of Stack data structure
2. ✅ Clean, readable code
3. ✅ Edge case handling
4. ✅ Time/space complexity analysis
5. ✅ Testing approach

**Extra points**:
- Explaining your approach before coding
- Walking through examples
- Optimizing for early returns
- Handling edge cases
- Writing test cases

---

## 📝 Practice Variations

### Bar Chart Variations
1. **Horizontal vs Vertical bars**
2. **Grouped bar charts** (multiple datasets)
3. **Stacked bar charts**
4. **Add sorting functionality**
5. **Export to image/PDF**

### Valid Parentheses Variations
1. **Minimum additions to make valid**
2. **Longest valid parentheses substring**
3. **Generate all valid combinations**
4. **Remove invalid parentheses**

---

Good luck với interviews tiếp theo! 🚀

