const problems = [
  // ================= EASY =================
  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    category: "Arrays",
    xp: 10,
    potd: true,
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    input: "nums = [2,7,11,15], target = 9",
    output: "[0,1]",
    example:
      "Because nums[0] + nums[1] == 9, we return [0,1].",
    testCases: [
      { input: [[2, 7, 11, 15], 9], output: [0, 1] },
      { input: [[3, 2, 4], 6], output: [1, 2] },
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {
  // write your code here
}`,
      python: `def twoSum(nums, target):
    pass`,
      java: `class Solution {
  public int[] twoSum(int[] nums, int target) {
      
  }
}`,
    },
  },

  {
    id: "palindrome-number",
    title: "Palindrome Number",
    difficulty: "Easy",
    category: "Math",
    xp: 10,
    description:
      "Given an integer x, return true if x is a palindrome, and false otherwise.",
    input: "x = 121",
    output: "true",
    example: "121 reads the same backward as forward.",
    testCases: [
      { input: [121], output: true },
      { input: [-121], output: false },
    ],
    starterCode: {
      javascript: `function isPalindrome(x) {
  
}`,
      python: `def isPalindrome(x):
    pass`,
      java: `class Solution {
  public boolean isPalindrome(int x) {
      
  }
}`,
    },
  },

  // ================= MEDIUM =================
  {
    id: "longest-substring",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    category: "Strings",
    xp: 20,
    potd: true,
    description:
      "Given a string s, find the length of the longest substring without repeating characters.",
    input: "s = 'abcabcbb'",
    output: "3",
    example:
      "The answer is 'abc', with the length of 3.",
    testCases: [
      { input: ["abcabcbb"], output: 3 },
      { input: ["bbbbb"], output: 1 },
    ],
    starterCode: {
      javascript: `function lengthOfLongestSubstring(s) {
  
}`,
      python: `def lengthOfLongestSubstring(s):
    pass`,
      java: `class Solution {
  public int lengthOfLongestSubstring(String s) {
      
  }
}`,
    },
  },

  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Medium",
    category: "Stack",
    xp: 20,
    description:
      "Given a string containing just the characters '(', ')', '{', '}', '[', ']', determine if the input string is valid.",
    input: "s = '()[]{}'",
    output: "true",
    example:
      "All brackets are correctly closed.",
    testCases: [
      { input: ["()[]{}"], output: true },
      { input: ["(]"], output: false },
    ],
    starterCode: {
      javascript: `function isValid(s) {
  
}`,
      python: `def isValid(s):
    pass`,
      java: `class Solution {
  public boolean isValid(String s) {
      
  }
}`,
    },
  },

  // ================= HARD =================
  {
    id: "merge-k-sorted-lists",
    title: "Merge K Sorted Lists",
    difficulty: "Hard",
    category: "Linked List",
    xp: 40,
    potd: true,
    description:
      "You are given an array of k linked-lists lists, each linked-list is sorted. Merge all the linked-lists into one sorted linked-list.",
    input: "lists = [[1,4,5],[1,3,4],[2,6]]",
    output: "[1,1,2,3,4,4,5,6]",
    example:
      "Merge all lists into one sorted list.",
    testCases: [
      {
        input: [[[1, 4, 5], [1, 3, 4], [2, 6]]],
        output: [1, 1, 2, 3, 4, 4, 5, 6],
      },
    ],
    starterCode: {
      javascript: `function mergeKLists(lists) {
  
}`,
      python: `def mergeKLists(lists):
    pass`,
      java: `class Solution {
  public ListNode mergeKLists(ListNode[] lists) {
      
  }
}`,
    },
  },
];

export default problems;
