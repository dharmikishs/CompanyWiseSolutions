const express = require('express');
const router = express.Router();

// Mock problems database
const problems = [
  {
    id: 1,
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Array',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      }
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9'
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    
};`,
      python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        pass`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        
    }
}`
    },
    testCases: [
      { input: '[2,7,11,15]', target: 9, output: '[0,1]' },
      { input: '[3,2,4]', target: 6, output: '[1,2]' },
      { input: '[3,3]', target: 6, output: '[0,1]' }
    ]
  },
  {
    id: 2,
    title: 'Add Two Numbers',
    difficulty: 'Medium',
    category: 'Linked List',
    description: 'You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.',
    examples: [
      {
        input: 'l1 = [2,4,3], l2 = [5,6,4]',
        output: '[7,0,8]',
        explanation: '342 + 465 = 807.'
      }
    ],
    constraints: [
      'The number of nodes in each linked list is in the range [1, 100].',
      '0 <= Node.val <= 9',
      'It is guaranteed that the list represents a number that does not have leading zeros.'
    ],
    starterCode: {
      javascript: `/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {
    
};`,
      python: `# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        pass`,
      java: `/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */
class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        
    }
}`
    },
    testCases: [
      { input: '[2,4,3]', input2: '[5,6,4]', output: '[7,0,8]' },
      { input: '[0]', input2: '[0]', output: '[0]' },
      { input: '[9,9,9,9,9,9,9]', input2: '[9,9,9,9]', output: '[8,9,9,9,0,0,0,1]' }
    ]
  }
];

// Get all problems
router.get('/', (req, res) => {
  const { difficulty, category, company } = req.query;
  
  let filteredProblems = problems;
  
  if (difficulty) {
    filteredProblems = filteredProblems.filter(p => p.difficulty.toLowerCase() === difficulty.toLowerCase());
  }
  
  if (category) {
    filteredProblems = filteredProblems.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }
  
  res.json(filteredProblems);
});

// Get problem by ID
router.get('/:id', (req, res) => {
  const problem = problems.find(p => p.id === parseInt(req.params.id));
  
  if (!problem) {
    return res.status(404).json({ error: 'Problem not found' });
  }
  
  res.json(problem);
});

// Submit solution
router.post('/:id/submit', (req, res) => {
  const { code, language, problemId } = req.body;
  
  // Mock code execution (in real app, use Docker containers for safety)
  const testCases = problems.find(p => p.id === parseInt(problemId))?.testCases || [];
  
  // Simple mock evaluation
  const results = testCases.map((testCase, index) => {
    const passed = Math.random() > 0.3; // 70% success rate for demo
    return {
      testCase: index + 1,
      passed,
      input: testCase.input,
      expectedOutput: testCase.output,
      actualOutput: passed ? testCase.output : 'Wrong Answer',
      executionTime: Math.random() * 100 + 10, // 10-110ms
      memoryUsed: Math.random() * 10 + 5 // 5-15MB
    };
  });
  
  const allPassed = results.every(r => r.passed);
  const totalTime = results.reduce((sum, r) => sum + r.executionTime, 0);
  const avgMemory = results.reduce((sum, r) => sum + r.memoryUsed, 0) / results.length;
  
  res.json({
    success: allPassed,
    results,
    statistics: {
      totalTestCases: testCases.length,
      passedTestCases: results.filter(r => r.passed).length,
      totalExecutionTime: totalTime.toFixed(2),
      averageMemoryUsage: avgMemory.toFixed(2)
    }
  });
});

module.exports = router; 