/**
 * Problem: Linked List Cycle (LeetCode 141)
 * Given head, the head of a linked list, determine if the linked list has a cycle in it.
 * 
 * There is a cycle in a linked list if there is some node in the list that can be reached 
 * again by continuously following the next pointer.
 * 
 * Return true if there is a cycle in the linked list. Otherwise, return false.
 * 
 * Example 1:
 * Input: head = [3,2,0,-4], pos = 1
 * Output: true
 * Explanation: There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed).
 * 
 * Example 2:
 * Input: head = [1,2], pos = 0
 * Output: true
 * Explanation: There is a cycle in the linked list, where the tail connects to the 0th node.
 * 
 * Example 3:
 * Input: head = [1], pos = -1
 * Output: false
 * Explanation: There is no cycle in the linked list.
 */

// Definition for singly-linked list
class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

/**
 * Approach 1: Floyd's Cycle Detection Algorithm (Two Pointers)
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * Pattern: Slow and Fast Pointers
 * - Slow pointer moves 1 step at a time
 * - Fast pointer moves 2 steps at a time
 * - If there's a cycle, fast pointer will eventually catch up to slow pointer
 */
function hasCycle1(head) {
    if (!head || !head.next) return false;
    
    let slow = head;
    let fast = head;
    
    while (fast && fast.next) {
        slow = slow.next;        // Move 1 step
        fast = fast.next.next;   // Move 2 steps
        
        if (slow === fast) {
            return true; // Cycle detected!
        }
    }
    
    return false; // No cycle
}

/**
 * Approach 2: Hash Set
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * Pattern: Store visited nodes in Set
 * - If we encounter a node we've seen before, there's a cycle
 */
function hasCycle2(head) {
    const visited = new Set();
    let current = head;
    
    while (current) {
        if (visited.has(current)) {
            return true; // Cycle detected!
        }
        
        visited.add(current);
        current = current.next;
    }
    
    return false; // No cycle
}

/**
 * Approach 3: Marking Nodes (Destructive)
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * Pattern: Mark visited nodes by changing their value
 * - Use a special value to mark visited nodes
 * - If we encounter a marked node, there's a cycle
 * 
 * Note: This approach modifies the original list
 */
function hasCycle3(head) {
    const MARKED_VALUE = -100001; // Special value to mark visited nodes
    
    let current = head;
    
    while (current) {
        if (current.val === MARKED_VALUE) {
            return true; // Cycle detected!
        }
        
        const originalVal = current.val;
        current.val = MARKED_VALUE;
        current = current.next;
    }
    
    return false; // No cycle
}

// Helper function to create a linked list with cycle
function createLinkedListWithCycle(values, cyclePos) {
    if (values.length === 0) return null;
    
    const nodes = values.map(val => new ListNode(val));
    
    // Connect nodes
    for (let i = 0; i < nodes.length - 1; i++) {
        nodes[i].next = nodes[i + 1];
    }
    
    // Create cycle if cyclePos >= 0
    if (cyclePos >= 0 && cyclePos < nodes.length) {
        nodes[nodes.length - 1].next = nodes[cyclePos];
    }
    
    return nodes[0];
}

// Helper function to create a linked list without cycle
function createLinkedList(values) {
    return createLinkedListWithCycle(values, -1);
}

// Test cases
function runTests() {
    console.log("=== LINKED LIST CYCLE TESTING ===");
    console.log();
    
    // Test case 1: [3,2,0,-4] with cycle at position 1
    console.log("Test case 1: [3,2,0,-4], cycle at pos 1");
    const head1 = createLinkedListWithCycle([3, 2, 0, -4], 1);
    console.log("Expected: true");
    console.log("Approach 1 (Floyd's):", hasCycle1(head1));
    console.log("Approach 2 (Hash Set):", hasCycle2(head1));
    console.log("Approach 3 (Marking):", hasCycle3(head1));
    console.log();
    
    // Test case 2: [1,2] with cycle at position 0
    console.log("Test case 2: [1,2], cycle at pos 0");
    const head2 = createLinkedListWithCycle([1, 2], 0);
    console.log("Expected: true");
    console.log("Approach 1 (Floyd's):", hasCycle1(head2));
    console.log("Approach 2 (Hash Set):", hasCycle2(head2));
    console.log("Approach 3 (Marking):", hasCycle3(head2));
    console.log();
    
    // Test case 3: [1] with no cycle
    console.log("Test case 3: [1], no cycle");
    const head3 = createLinkedList([1]);
    console.log("Expected: false");
    console.log("Approach 1 (Floyd's):", hasCycle1(head3));
    console.log("Approach 2 (Hash Set):", hasCycle2(head3));
    console.log("Approach 3 (Marking):", hasCycle3(head3));
    console.log();
    
    // Test case 4: Empty list
    console.log("Test case 4: Empty list");
    const head4 = null;
    console.log("Expected: false");
    console.log("Approach 1 (Floyd's):", hasCycle1(head4));
    console.log("Approach 2 (Hash Set):", hasCycle2(head4));
    console.log("Approach 3 (Marking):", hasCycle3(head4));
    console.log();
    
    // Test case 5: Single node with self-cycle
    console.log("Test case 5: [1] with self-cycle");
    const head5 = new ListNode(1);
    head5.next = head5; // Self-cycle
    console.log("Expected: true");
    console.log("Approach 1 (Floyd's):", hasCycle1(head5));
    console.log("Approach 2 (Hash Set):", hasCycle2(head5));
    console.log("Approach 3 (Marking):", hasCycle3(head5));
}

runTests();

/**
 * PATTERN ANALYSIS:
 * 
 * 1. **Floyd's Cycle Detection (Recommended)**:
 *    - Use slow and fast pointers
 *    - Slow moves 1 step, fast moves 2 steps
 *    - If there's a cycle, fast will catch up to slow
 *    - Time: O(n), Space: O(1)
 *    - Most efficient approach
 * 
 * 2. **Hash Set**:
 *    - Store visited nodes in Set
 *    - If we see a node again, there's a cycle
 *    - Time: O(n), Space: O(n)
 *    - Easy to understand and implement
 * 
 * 3. **Marking Nodes (Destructive)**:
 *    - Mark visited nodes with special value
 *    - If we see a marked node, there's a cycle
 *    - Time: O(n), Space: O(1)
 *    - Modifies original list (not recommended)
 * 
 * KEY INSIGHTS:
 * - Floyd's algorithm is the most elegant solution
 * - It's based on the mathematical principle that if there's a cycle,
 *   the fast pointer will eventually catch up to the slow pointer
 * - The algorithm doesn't need to know the length of the cycle
 * - It works for any cycle length
 * 
 * FOLLOW-UP QUESTIONS:
 * - Can you find the start of the cycle?
 * - Can you find the length of the cycle?
 * - Can you solve it with O(1) space?
 */