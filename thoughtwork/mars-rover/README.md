# Mars Rover Kata 🚀

## Đề bài
NASA cần điều khiển robot trên sao Hỏa. Robot di chuyển trên lưới 2D.

## Requirements

### 1. Vị trí & Hướng
- Robot có vị trí `(x, y)` và hướng `N/S/E/W`
- Ví dụ: `(0, 0, N)` = tọa độ (0,0), quay về Bắc

### 2. Commands
- `L` = Quay trái 90°
- `R` = Quay phải 90°
- `M` = Di chuyển 1 bước về phía đang quay

### 3. Ví dụ
```
Input:  (0, 0, N), commands = "M"
Output: (0, 1, N)

Input:  (0, 0, N), commands = "RMM"
Output: (2, 0, E)
```

## Test Cases

### Basic Movement
- `(0, 0, N) + "M" → (0, 1, N)`
- `(0, 0, E) + "M" → (1, 0, E)`
- `(0, 0, S) + "M" → (0, -1, S)`
- `(0, 0, W) + "M" → (-1, 0, W)`

### Rotation
- `(0, 0, N) + "L" → (0, 0, W)`
- `(0, 0, N) + "R" → (0, 0, E)`
- `(0, 0, N) + "LL" → (0, 0, S)`
- `(0, 0, N) + "LLLL" → (0, 0, N)` (full circle)

### Complex
- `(1, 2, N) + "LMLMLMLMM" → (1, 3, N)`
- `(3, 3, E) + "MMRMMRMRRM" → (5, 1, E)`

### Edge Cases
- Empty command string → no change
- Unknown command → throw error or ignore?
- Negative coordinates → allowed?

## Cách chạy
```bash
cd mars-rover
npm install
npm test
```

## Bonus Challenges (nếu xong sớm)
1. ✅ Thêm validation cho invalid commands
2. ✅ Thêm boundary checking (grid size limit)
3. ✅ Thêm obstacles (rover không đi qua được)
4. ✅ Refactor với Strategy Pattern cho directions
