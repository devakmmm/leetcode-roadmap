const roadmap = [
  {
    id: "arrays",
    title: "Arrays & Hashing",
    stage: "Foundations",
    focus: "Build your foundation with counting, mapping, and duplicate detection patterns.",
    lessons: [
      {
        id: "contains-duplicate",
        title: "Contains Duplicate",
        difficulty: "Easy",
        summary: "Use a set to detect a repeat in one pass.",
        goal: "Return true if any number appears at least twice in the array.",
        approach:
          "Track seen numbers in a set. If a number is already in the set, return true. This gives us O(1) lookup time.",
        example: "nums = [1, 2, 3, 1] → true (1 appears twice)",
        starter: "def contains_duplicate(nums):\n    # Your code here\n    pass",
        steps: [
          "Think First: What data structure allows O(1) lookups? A hash set!",
          "Create an empty set named 'seen' to record numbers we've encountered.",
          "Loop through each number in the array from left to right.",
          "For each number, check: Have we seen this before? (Is it in our set?)",
          "If YES → We found a duplicate! Return True immediately.",
          "If NO → Add this number to our 'seen' set and continue.",
          "After checking all numbers, no duplicate was found. Return False.",
          "Reflect: Why is this O(n) time? We visit each element once. Why O(n) space? Worst case, we store all unique elements."
        ],
        hints: [
          "What if you sorted the array first? Adjacent elements would be duplicates.",
          "A set only stores unique values - what happens when you try to add a duplicate?",
          "You can check membership in a set with the 'in' keyword in O(1) time."
        ],
        complexity: "Time O(n) - single pass through array, Space O(n) - storing up to n elements in set.",
        resources: [
          { label: "LeetCode #217", url: "https://leetcode.com/problems/contains-duplicate/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=3OamzN90kPg" }
        ]
      },
      {
        id: "valid-anagram",
        title: "Valid Anagram",
        difficulty: "Easy",
        summary: "Count letters and compare frequency maps.",
        goal: "Return true if two strings are anagrams (same letters, different order).",
        approach:
          "Count characters in both strings using a dictionary. For anagrams, the character frequencies must match exactly.",
        example: "s = 'anagram', t = 'nagaram' → true (same letters, rearranged)",
        starter: "def is_anagram(s, t):\n    # Your code here\n    pass",
        steps: [
          "Quick Check: If lengths differ, they can't be anagrams. Return False early.",
          "Strategy: We'll count characters in s, then 'subtract' characters from t.",
          "Create a dictionary 'counts' to store character frequencies.",
          "Loop through string s: For each character, increment its count in the dictionary.",
          "Loop through string t: For each character, decrement its count.",
          "Key Insight: If t has a character not in s (or more of it), the count goes negative or missing.",
          "If any count goes below zero or a character is missing, return False.",
          "After processing, if counts are all zero (balanced), return True.",
          "Reflect: This is O(n) time with O(1) space for fixed alphabet (26 letters). Why?"
        ],
        hints: [
          "What would happen if you sorted both strings? Anagrams would become identical!",
          "A Counter/defaultdict can simplify the counting logic.",
          "Consider what 'balanced' means: every +1 from s should have a -1 from t."
        ],
        complexity: "Time O(n), Space O(1) for fixed alphabet (26 lowercase letters).",
        resources: [
          { label: "LeetCode #242", url: "https://leetcode.com/problems/valid-anagram/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=9UtInBqnCgA" }
        ]
      },
      {
        id: "two-sum",
        title: "Two Sum",
        difficulty: "Easy",
        summary: "Store complements in a hash map for O(1) lookup.",
        goal: "Return indices of two numbers that add up to the target.",
        approach:
          "For each number, calculate what value we need (complement = target - current). Check if we've seen that complement before.",
        example: "nums = [2, 7, 11, 15], target = 9 → [0, 1] (2 + 7 = 9)",
        starter: "def two_sum(nums, target):\n    # Your code here\n    pass",
        steps: [
          "Understanding: We need TWO numbers that sum to target. For any number n, its partner would be (target - n).",
          "Create a dictionary 'seen' to map each value to its index.",
          "Loop through the array with both index and value (use enumerate).",
          "For current number n, calculate complement = target - n.",
          "Check: Is complement in our 'seen' dictionary?",
          "If YES → We found our pair! Return [seen[complement], current_index].",
          "If NO → Store current number and index: seen[n] = current_index.",
          "Why store AFTER checking? To avoid using the same element twice!",
          "Return empty list if no solution (though problem guarantees one exists).",
          "Reflect: This is O(n) time vs O(n²) for brute force. Hash maps are powerful!"
        ],
        hints: [
          "If you need a + b = target, and you know a, then b = target - a.",
          "The hash map stores values we've already seen, not future values.",
          "Order matters: check first, then store, to avoid using same index twice."
        ],
        complexity: "Time O(n) - single pass, Space O(n) - storing up to n elements.",
        resources: [
          { label: "LeetCode #1", url: "https://leetcode.com/problems/two-sum/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=KLlXCFG5TnA" }
        ]
      },
      {
        id: "group-anagrams",
        title: "Group Anagrams",
        difficulty: "Medium",
        summary: "Use sorted strings or character counts as keys.",
        goal: "Group strings that are anagrams of each other.",
        approach:
          "Anagrams share the same sorted form. Use the sorted string as a dictionary key to group them.",
        example: 'strs = ["eat","tea","tan","ate","nat","bat"] → [["bat"],["nat","tan"],["ate","eat","tea"]]',
        starter: "def group_anagrams(strs):\n    # Your code here\n    pass",
        steps: [
          "Key Insight: All anagrams, when sorted, become the same string. 'eat', 'tea', 'ate' → 'aet'.",
          "Create a dictionary where keys are sorted strings, values are lists of original strings.",
          "Loop through each string in the input array.",
          "For each string, create its key by sorting its characters.",
          "Add the original string to the list at that key in the dictionary.",
          "After processing all strings, return all the values (lists) from the dictionary.",
          "Alternative approach: Use character count tuple as key (avoids sorting cost).",
          "Reflect: Sorting each string is O(k log k) where k is string length. Can we do better with counting?"
        ],
        hints: [
          "sorted('eat') returns ['a', 'e', 't'] - you can join it to get 'aet'.",
          "defaultdict(list) automatically creates empty lists for new keys.",
          "For the count approach, use a tuple of 26 integers as the key."
        ],
        complexity: "Time O(n * k log k) with sorting, O(n * k) with counting. Space O(n * k).",
        resources: [
          { label: "LeetCode #49", url: "https://leetcode.com/problems/group-anagrams/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=vzdNOK2oB2E" }
        ]
      }
    ],
  },
  {
    id: "two-pointers",
    title: "Two Pointers",
    stage: "Foundations",
    focus: "Shrink or expand ranges efficiently without extra space.",
    lessons: [
      {
        id: "valid-palindrome",
        title: "Valid Palindrome",
        difficulty: "Easy",
        summary: "Skip non-alphanumerics and compare from both ends.",
        goal: "Return true if a string is a palindrome, ignoring non-alphanumeric characters and case.",
        approach:
          "Use left and right pointers. Move them inward, skipping non-letters/digits, and compare characters.",
        example: "s = 'A man, a plan, a canal: Panama' → true",
        starter: "def is_palindrome(s):\n    # Your code here\n    pass",
        steps: [
          "Understanding: A palindrome reads the same forwards and backwards. We ignore punctuation and case.",
          "Initialize two pointers: left at start (0), right at end (len-1).",
          "While left < right, we'll move toward the center.",
          "Skip non-alphanumeric: If s[left] isn't a letter/digit, increment left and continue.",
          "Skip non-alphanumeric: If s[right] isn't a letter/digit, decrement right and continue.",
          "Now both point to valid characters. Compare them (lowercase to ignore case).",
          "If they don't match → Not a palindrome. Return False.",
          "If they match → Move both pointers inward (left++, right--).",
          "If the loop completes, all characters matched. Return True.",
          "Reflect: This is O(n) time, O(1) space. No extra string creation needed!"
        ],
        hints: [
          "str.isalnum() checks if a character is alphanumeric.",
          "str.lower() converts to lowercase for case-insensitive comparison.",
          "Be careful with the while loop: multiple skips might be needed before comparing."
        ],
        complexity: "Time O(n) - each character visited at most twice, Space O(1) - only pointers.",
        resources: [
          { label: "LeetCode #125", url: "https://leetcode.com/problems/valid-palindrome/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=jJXJ16kPFWg" }
        ]
      },
      {
        id: "two-sum-ii",
        title: "Two Sum II - Sorted Array",
        difficulty: "Medium",
        summary: "Use the sorted property to move pointers intelligently.",
        goal: "Find two numbers in a SORTED array that sum to target. Return 1-indexed positions.",
        approach:
          "Start pointers at both ends. If sum is too small, move left up. If too big, move right down.",
        example: "numbers = [2, 7, 11, 15], target = 9 → [1, 2] (indices are 1-based)",
        starter: "def two_sum_sorted(numbers, target):\n    # Your code here\n    pass",
        steps: [
          "Key Insight: The array is SORTED! This lets us use two pointers instead of a hash map.",
          "Initialize: left = 0 (smallest), right = len-1 (largest).",
          "Calculate current_sum = numbers[left] + numbers[right].",
          "Compare with target:",
          "  • If current_sum == target → Found it! Return [left+1, right+1] (1-indexed).",
          "  • If current_sum < target → Sum is too small. Move left pointer right to increase sum.",
          "  • If current_sum > target → Sum is too big. Move right pointer left to decrease sum.",
          "Repeat until pointers meet or solution is found.",
          "Why does this work? Moving left increases the sum, moving right decreases it.",
          "Reflect: O(n) time, O(1) space - more efficient than hash map approach!"
        ],
        hints: [
          "Think about why we can't miss the answer by moving pointers too far.",
          "The sorted property guarantees: numbers[left] ≤ numbers[right].",
          "Don't forget: the problem asks for 1-indexed positions!"
        ],
        complexity: "Time O(n) - single pass with two pointers, Space O(1) - constant extra space.",
        resources: [
          { label: "LeetCode #167", url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=cQ1Oz4ckceM" }
        ]
      },
      {
        id: "three-sum",
        title: "3Sum",
        difficulty: "Medium",
        summary: "Fix one value, then use two-pointer technique for the remaining two.",
        goal: "Find all unique triplets that sum to zero. No duplicate triplets allowed.",
        approach:
          "Sort the array. For each element, use two pointers to find pairs that sum to its negative.",
        example: "nums = [-1, 0, 1, 2, -1, -4] → [[-1, -1, 2], [-1, 0, 1]]",
        starter: "def three_sum(nums):\n    # Your code here\n    pass",
        steps: [
          "First, sort the array. This enables two-pointer technique and helps skip duplicates.",
          "Loop through array with index i. Current element is the 'anchor'.",
          "Skip duplicate anchors: If nums[i] == nums[i-1], continue (avoid duplicate triplets).",
          "For remaining elements, we need two numbers that sum to -nums[i].",
          "Set up two pointers: left = i + 1, right = end of array.",
          "Calculate total = nums[i] + nums[left] + nums[right].",
          "If total == 0 → Found a triplet! Add it to results.",
          "  • Move both pointers and skip duplicates on both sides.",
          "If total < 0 → Need larger sum. Move left pointer right.",
          "If total > 0 → Need smaller sum. Move right pointer left.",
          "Continue until left and right meet, then move to next anchor.",
          "Reflect: Sorting + two pointers gives O(n²) vs O(n³) brute force."
        ],
        hints: [
          "Sorting first is crucial - it enables duplicate skipping and two pointers.",
          "When you find a triplet, skip ALL duplicates before continuing.",
          "Early optimization: if nums[i] > 0, no triplet is possible (all remaining are positive)."
        ],
        complexity: "Time O(n²) - sorting O(n log n) + nested loops O(n²), Space O(1) or O(n) for sort.",
        resources: [
          { label: "LeetCode #15", url: "https://leetcode.com/problems/3sum/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=jzZsG8n2R9A" }
        ]
      },
      {
        id: "container-water",
        title: "Container With Most Water",
        difficulty: "Medium",
        summary: "Maximize area by moving the shorter line inward.",
        goal: "Find two lines that form a container holding the most water.",
        approach:
          "Start with widest container (both ends). Move the shorter line inward to potentially find a taller one.",
        example: "height = [1,8,6,2,5,4,8,3,7] → 49 (lines at index 1 and 8)",
        starter: "def max_area(height):\n    # Your code here\n    pass",
        steps: [
          "Understanding: Area = width × min(left_height, right_height). We want to maximize this.",
          "Start with maximum width: left = 0, right = len-1.",
          "Calculate current area = (right - left) × min(height[left], height[right]).",
          "Track the maximum area seen so far.",
          "Key Decision: Which pointer to move?",
          "  • Moving the taller line can only decrease area (width decreases, height can't improve).",
          "  • Moving the shorter line MIGHT find a taller line (potential improvement).",
          "Always move the pointer at the shorter line.",
          "Repeat until pointers meet.",
          "Return the maximum area found.",
          "Reflect: Why is greedy optimal here? Proof by contradiction shows moving shorter line never misses the answer."
        ],
        hints: [
          "The area is limited by the shorter line - that's the bottleneck.",
          "Width always decreases, so we need height to compensate.",
          "Think: why can we safely ignore all areas formed with the shorter line?"
        ],
        complexity: "Time O(n) - single pass, Space O(1) - only pointers and max tracker.",
        resources: [
          { label: "LeetCode #11", url: "https://leetcode.com/problems/container-with-most-water/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=UuiTKBwPgAo" }
        ]
      }
    ],
  },
  {
    id: "sliding-window",
    title: "Sliding Window",
    stage: "Core",
    focus: "Efficiently track window state as you move through arrays or strings.",
    lessons: [
      {
        id: "best-time",
        title: "Best Time to Buy and Sell Stock",
        difficulty: "Easy",
        summary: "Track minimum price seen and calculate best profit.",
        goal: "Return the maximum profit from one buy and one sell transaction.",
        approach:
          "Keep a running minimum price. At each day, calculate potential profit if we sold today.",
        example: "prices = [7, 1, 5, 3, 6, 4] → 5 (buy at 1, sell at 6)",
        starter: "def max_profit(prices):\n    # Your code here\n    pass",
        steps: [
          "Understanding: We must buy BEFORE we sell. Find the best buy-sell pair.",
          "Track two things: minimum price seen so far, maximum profit possible.",
          "Initialize: min_price = first price, max_profit = 0 (worst case: no profit).",
          "Loop through each price starting from the second day.",
          "Update min_price if current price is lower. This is our best buying opportunity so far.",
          "Calculate potential profit: current_price - min_price.",
          "Update max_profit if this potential profit is better.",
          "After processing all days, return max_profit.",
          "Key Insight: We're essentially looking for the largest 'valley to peak' in order.",
          "Reflect: O(n) time, O(1) space. We only need to track 2 values!"
        ],
        hints: [
          "We don't need to know WHEN to buy/sell, just the maximum profit.",
          "Every day is a potential selling day. What's the best profit if we sell today?",
          "The minimum price before today is always the best buy price."
        ],
        complexity: "Time O(n) - single pass, Space O(1) - two variables.",
        resources: [
          { label: "LeetCode #121", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=1pkOgXD63yU" }
        ]
      },
      {
        id: "longest-substring",
        title: "Longest Substring Without Repeating",
        difficulty: "Medium",
        summary: "Expand right, shrink left when duplicates appear.",
        goal: "Return the length of the longest substring without repeating characters.",
        approach:
          "Use a sliding window. Track last seen index of each character. Jump left pointer past duplicates.",
        example: "s = 'abcabcbb' → 3 (substring 'abc')",
        starter: "def length_of_longest_substring(s):\n    # Your code here\n    pass",
        steps: [
          "Understanding: We want a window with all unique characters. Expand right, shrink left when needed.",
          "Use a dictionary to store: character → most recent index.",
          "Maintain: left pointer (window start), max_length (answer).",
          "Expand: Loop through string with right pointer.",
          "Check: Is s[right] already in our window (seen after left)?",
          "If YES → Move left to (last_seen[char] + 1). Shrink window past the duplicate.",
          "Update: Store/update last_seen[s[right]] = right.",
          "Calculate: Current window length = right - left + 1.",
          "Update max_length if current window is larger.",
          "After processing, return max_length.",
          "Reflect: This is O(n) because each character is visited at most twice (once by right, once by left)."
        ],
        hints: [
          "The window is [left, right]. All characters in this range should be unique.",
          "When you see a repeat, you need to shrink past the PREVIOUS occurrence.",
          "Use max(left, last_seen[char] + 1) to handle characters that were before current left."
        ],
        complexity: "Time O(n) - each character visited at most twice, Space O(min(n, alphabet_size)).",
        resources: [
          { label: "LeetCode #3", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=wiGpQwVHdE0" }
        ]
      },
      {
        id: "permutation-in-string",
        title: "Permutation in String",
        difficulty: "Medium",
        summary: "Fixed-size window with character count comparison.",
        goal: "Return true if s2 contains any permutation of s1.",
        approach:
          "Use a sliding window of size len(s1). Compare character frequencies between window and s1.",
        example: "s1 = 'ab', s2 = 'eidbaooo' → true (s2 contains 'ba')",
        starter: "def check_inclusion(s1, s2):\n    # Your code here\n    pass",
        steps: [
          "Understanding: A permutation has the same character frequencies. We need a window matching s1's counts.",
          "Edge case: If len(s1) > len(s2), return False immediately.",
          "Build a frequency map 'need' for s1.",
          "Use a frequency map 'window' for current window in s2.",
          "Initialize window with first len(s1) characters of s2.",
          "Check: Does window == need? If yes, return True.",
          "Slide the window: Add right character, remove leftmost character.",
          "Each time the window slides, compare counts. If they match, return True.",
          "After sliding through all of s2, no permutation found. Return False.",
          "Optimization: Instead of comparing full dicts, track a 'matches' counter.",
          "Reflect: O(n) with 26-char comparison per step, or O(n) with matches optimization."
        ],
        hints: [
          "Since window size is fixed, you add one char and remove one char each step.",
          "Counter from collections makes frequency comparison easy.",
          "The 'matches' optimization: track how many of 26 chars have matching counts."
        ],
        complexity: "Time O(n) where n = len(s2), Space O(1) - fixed 26-character alphabet.",
        resources: [
          { label: "LeetCode #567", url: "https://leetcode.com/problems/permutation-in-string/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=UbyhOgBN834" }
        ]
      },
      {
        id: "min-window-substring",
        title: "Minimum Window Substring",
        difficulty: "Hard",
        summary: "Expand to include all chars, shrink to minimize window.",
        goal: "Find the smallest substring of s that contains all characters of t.",
        approach:
          "Expand window until it contains all of t, then shrink from left while maintaining validity.",
        example: "s = 'ADOBECODEBANC', t = 'ABC' → 'BANC'",
        starter: "def min_window(s, t):\n    # Your code here\n    pass",
        steps: [
          "Build a frequency map 'need' for t. Track how many unique chars we need to match.",
          "Use a 'window' frequency map and a 'have' counter (chars with sufficient count).",
          "Expand: Move right pointer, add s[right] to window.",
          "When adding a char, check if it meets 'need' requirement. If yes, increment 'have'.",
          "When 'have' equals 'need' count (all chars satisfied), window is valid.",
          "Shrink: While valid, try to minimize. Move left pointer.",
          "Before shrinking, record window if it's smaller than current best.",
          "When removing a char, check if we drop below 'need'. If yes, decrement 'have'.",
          "Continue until right reaches end.",
          "Return the smallest valid window found.",
          "This is a classic 'expand then contract' pattern!"
        ],
        hints: [
          "A character might appear multiple times in t - track counts, not just presence.",
          "Valid window means: for each char in t, window has at least that many.",
          "Use two pointers and counter to avoid repeated full comparisons."
        ],
        complexity: "Time O(n + m) - each char visited at most twice, Space O(n + m) for hash maps.",
        resources: [
          { label: "LeetCode #76", url: "https://leetcode.com/problems/minimum-window-substring/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=jSto0O4AJbM" }
        ]
      }
    ],
  },
  {
    id: "stack",
    title: "Stack",
    stage: "Core",
    focus: "Use LIFO structure for matching, parsing, and backtracking.",
    lessons: [
      {
        id: "valid-parentheses",
        title: "Valid Parentheses",
        difficulty: "Easy",
        summary: "Use a stack to match opening and closing brackets.",
        goal: "Return true if all brackets close in the correct order.",
        approach:
          "Push opening brackets onto stack. When closing bracket appears, check if it matches the top.",
        example: "s = '()[]{}' → true | s = '([)]' → false",
        starter: "def is_valid(s):\n    # Your code here\n    pass",
        steps: [
          "Create an empty stack (list in Python) for tracking open brackets.",
          "Create a mapping: closing bracket → corresponding opening bracket.",
          "Loop through each character in the string.",
          "If it's a closing bracket (')', ']', or '}'):",
          "  • Check if stack is empty (nothing to match). If empty, return False.",
          "  • Pop the top of stack. Does it match the expected opening bracket?",
          "  • If no match, return False.",
          "If it's an opening bracket, push it onto the stack.",
          "After processing all characters, check if stack is empty.",
          "If empty → All brackets matched. Return True.",
          "If not empty → Some opening brackets never closed. Return False.",
          "Reflect: Stack's LIFO property perfectly handles nested structures!"
        ],
        hints: [
          "Create a dictionary: {')': '(', ']': '[', '}': '{'}.",
          "An opening bracket should always be on top when its closing bracket appears.",
          "What if string starts with a closing bracket? Stack would be empty!"
        ],
        complexity: "Time O(n) - single pass, Space O(n) - stack size in worst case.",
        resources: [
          { label: "LeetCode #20", url: "https://leetcode.com/problems/valid-parentheses/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=WTzjTskDFMg" }
        ]
      },
      {
        id: "min-stack",
        title: "Min Stack",
        difficulty: "Medium",
        summary: "Track minimum value at each stack state.",
        goal: "Design a stack that supports push, pop, top, and getMin in O(1) time.",
        approach:
          "Store each element alongside the minimum value at that point in time.",
        example: "push(-2), push(0), push(-3), getMin() → -3, pop(), getMin() → -2",
        starter: "class MinStack:\n    def __init__(self):\n        # Your code here\n        pass",
        steps: [
          "Key Insight: We need to remember what the minimum was at EACH state of the stack.",
          "Approach: Store pairs (value, min_at_this_point) instead of just values.",
          "Initialize: Create an empty list to hold our stack of pairs.",
          "Push(val): Calculate new_min = min(val, current_min). Push (val, new_min).",
          "  • If stack is empty, min is just the value itself.",
          "Pop(): Simply pop from the stack. The pair disappears.",
          "Top(): Return the value (first element) of the top pair.",
          "GetMin(): Return the min_at_this_point (second element) of the top pair.",
          "Why this works: Each pair 'remembers' what the minimum was when it was pushed.",
          "When we pop, we restore to the previous state's minimum automatically.",
          "Reflect: Extra O(n) space but O(1) for all operations!"
        ],
        hints: [
          "You could use two separate stacks: one for values, one for minimums.",
          "The minimum can only change (decrease) when we push, never when we pop.",
          "Think of it as taking a 'snapshot' of the minimum with each push."
        ],
        complexity: "Time O(1) for all operations, Space O(n) - storing pairs.",
        resources: [
          { label: "LeetCode #155", url: "https://leetcode.com/problems/min-stack/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=qkLl7nAwDPo" }
        ]
      },
      {
        id: "eval-rpn",
        title: "Evaluate Reverse Polish Notation",
        difficulty: "Medium",
        summary: "Process operators by popping operands from stack.",
        goal: "Evaluate an arithmetic expression in Reverse Polish Notation.",
        approach:
          "Push numbers. When operator appears, pop two numbers, apply operator, push result.",
        example: "tokens = ['2', '1', '+', '3', '*'] → 9 ((2 + 1) * 3)",
        starter: "def eval_rpn(tokens):\n    # Your code here\n    pass",
        steps: [
          "Understanding RPN: Operator comes AFTER its operands. No parentheses needed!",
          "Create an empty stack for operands.",
          "Loop through each token.",
          "If token is a number, convert to int and push onto stack.",
          "If token is an operator (+, -, *, /):",
          "  • Pop two values: b = stack.pop(), a = stack.pop() (order matters!).",
          "  • Apply operation: result = a OP b.",
          "  • Push result back onto stack.",
          "Important: For subtraction and division, order is a OP b, not b OP a!",
          "For division, truncate toward zero: use int(a / b).",
          "After all tokens processed, stack has one element: the answer.",
          "Return stack.pop().",
          "Reflect: Stack naturally handles the 'most recent operands first' nature of RPN."
        ],
        hints: [
          "In Python, use int(a / b) for truncation toward zero (not // which floors).",
          "The second popped value is the LEFT operand: a - b, not b - a.",
          "Handle negative numbers: '-1' is a number, '-' alone is an operator."
        ],
        complexity: "Time O(n) - process each token once, Space O(n) - stack size.",
        resources: [
          { label: "LeetCode #150", url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=iu0082c4HDE" }
        ]
      }
    ],
  },
  {
    id: "binary-search",
    title: "Binary Search",
    stage: "Core",
    focus: "Leverage sorted data to eliminate half the search space each step.",
    lessons: [
      {
        id: "binary-search",
        title: "Binary Search",
        difficulty: "Easy",
        summary: "The classic divide-and-conquer search algorithm.",
        goal: "Return the index of target in a sorted array, or -1 if not found.",
        approach:
          "Repeatedly compare target with middle element. Eliminate half of remaining elements each time.",
        example: "nums = [-1, 0, 3, 5, 9, 12], target = 9 → 4",
        starter: "def search(nums, target):\n    # Your code here\n    pass",
        steps: [
          "Binary search requires a SORTED array. This is the prerequisite!",
          "Initialize pointers: left = 0, right = len(nums) - 1.",
          "Loop while left <= right (there's still a search space).",
          "Calculate mid = (left + right) // 2.",
          "Compare nums[mid] with target:",
          "  • If equal → Found it! Return mid.",
          "  • If nums[mid] < target → Target is in right half. Set left = mid + 1.",
          "  • If nums[mid] > target → Target is in left half. Set right = mid - 1.",
          "If loop ends without finding, target doesn't exist. Return -1.",
          "Why mid + 1 and mid - 1? We've already checked mid, exclude it!",
          "Reflect: Each iteration eliminates half. log₂(n) iterations max = O(log n)!"
        ],
        hints: [
          "Be careful with the loop condition: left <= right, not left < right.",
          "To avoid integer overflow: mid = left + (right - left) // 2.",
          "Draw it out! Trace through a small example to understand the halving."
        ],
        complexity: "Time O(log n) - halving search space each step, Space O(1) - just pointers.",
        resources: [
          { label: "LeetCode #704", url: "https://leetcode.com/problems/binary-search/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=s4DPM8ct1pI" }
        ]
      },
      {
        id: "search-rotated",
        title: "Search in Rotated Sorted Array",
        difficulty: "Medium",
        summary: "Find the sorted half and decide which side to search.",
        goal: "Search in a sorted array that has been rotated at some pivot.",
        approach:
          "At each step, one half is always sorted. Determine which half contains the target.",
        example: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0 → 4",
        starter: "def search_rotated(nums, target):\n    # Your code here\n    pass",
        steps: [
          "Key Insight: Even rotated, ONE half is always properly sorted.",
          "Initialize: left = 0, right = len(nums) - 1.",
          "Loop while left <= right.",
          "Calculate mid. Check if nums[mid] == target (found it!).",
          "Determine which half is sorted by comparing nums[left] with nums[mid].",
          "If nums[left] <= nums[mid] → Left half is sorted.",
          "  • Is target in range [nums[left], nums[mid])? Search left half.",
          "  • Otherwise, search right half.",
          "If nums[mid] < nums[left] → Right half is sorted.",
          "  • Is target in range (nums[mid], nums[right]]? Search right half.",
          "  • Otherwise, search left half.",
          "Update left or right accordingly. Continue until found or exhausted.",
          "Reflect: We're still halving! O(log n) maintained despite rotation."
        ],
        hints: [
          "At least one half will be 'normal' sorted - use that for easy range check.",
          "Be careful with boundary conditions: use <= for the sorted half check.",
          "Draw the rotated array and trace through to see the pattern."
        ],
        complexity: "Time O(log n) - still halving each step, Space O(1).",
        resources: [
          { label: "LeetCode #33", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=U8XENwh8Oy8" }
        ]
      },
      {
        id: "min-rotated",
        title: "Find Minimum in Rotated Array",
        difficulty: "Medium",
        summary: "Shrink toward the unsorted half where the minimum lives.",
        goal: "Find the minimum element in a rotated sorted array.",
        approach:
          "Compare mid with right. If mid > right, minimum is in the right half.",
        example: "nums = [3, 4, 5, 1, 2] → 1",
        starter: "def find_min(nums):\n    # Your code here\n    pass",
        steps: [
          "Key Insight: The minimum is where the rotation 'broke' the sorted order.",
          "Initialize: left = 0, right = len(nums) - 1.",
          "Loop while left < right (not <= because we're converging to one element).",
          "Calculate mid = (left + right) // 2.",
          "Compare nums[mid] with nums[right]:",
          "  • If nums[mid] > nums[right] → Minimum is in right half (the 'break' is there).",
          "    Set left = mid + 1.",
          "  • If nums[mid] <= nums[right] → This half is sorted, minimum is at mid or left of it.",
          "    Set right = mid (keep mid as possibility).",
          "When left == right, we've found the minimum.",
          "Return nums[left].",
          "Reflect: We compare with right, not left, to handle non-rotated arrays correctly."
        ],
        hints: [
          "Non-rotated array: minimum is at index 0. This case should work too!",
          "Think about what nums[mid] > nums[right] implies about the rotation point.",
          "When moving right = mid, we keep mid as a candidate. When moving left = mid + 1, we exclude mid."
        ],
        complexity: "Time O(log n), Space O(1).",
        resources: [
          { label: "LeetCode #153", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=nIVW4P8b1VA" }
        ]
      }
    ],
  },
  {
    id: "linked-list",
    title: "Linked List",
    stage: "Core",
    focus: "Master pointer manipulation and the fast/slow pointer technique.",
    lessons: [
      {
        id: "reverse-list",
        title: "Reverse Linked List",
        difficulty: "Easy",
        summary: "Iteratively reverse pointers one by one.",
        goal: "Reverse a singly linked list and return the new head.",
        approach:
          "Use three pointers: prev, curr, next. Redirect each node's pointer to the previous node.",
        example: "1 → 2 → 3 → 4 → 5 becomes 5 → 4 → 3 → 2 → 1",
        starter: "def reverse_list(head):\n    # Your code here\n    pass",
        steps: [
          "Visualize: We're rewiring arrows to point backwards.",
          "Initialize: prev = None (will become the new tail), curr = head.",
          "Loop while curr is not None:",
          "  • Save next node: next_temp = curr.next (we'll lose this reference otherwise).",
          "  • Reverse the link: curr.next = prev (point current backwards).",
          "  • Move prev forward: prev = curr.",
          "  • Move curr forward: curr = next_temp.",
          "When curr is None, prev points to the last node (now first node).",
          "Return prev as the new head.",
          "Key Insight: We process one node at a time, never losing references.",
          "Reflect: O(n) time, O(1) space. Can you do it recursively? (Same time, O(n) space)"
        ],
        hints: [
          "Draw it out! Sketch nodes and arrows, then trace the pointer changes.",
          "The order of operations matters: save next BEFORE changing curr.next.",
          "prev starts as None because the new tail should point to nothing."
        ],
        complexity: "Time O(n) - visit each node once, Space O(1) - constant extra pointers.",
        resources: [
          { label: "LeetCode #206", url: "https://leetcode.com/problems/reverse-linked-list/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=G0_I-ZF0S38" }
        ]
      },
      {
        id: "merge-two",
        title: "Merge Two Sorted Lists",
        difficulty: "Easy",
        summary: "Use a dummy head and compare nodes one by one.",
        goal: "Merge two sorted linked lists into one sorted list.",
        approach:
          "Compare heads of both lists. Attach the smaller one to result. Advance that list's pointer.",
        example: "1→2→4 and 1→3→4 becomes 1→1→2→3→4→4",
        starter: "def merge_two_lists(l1, l2):\n    # Your code here\n    pass",
        steps: [
          "Create a dummy node. This simplifies handling the head of result list.",
          "Create a tail pointer starting at dummy. This is where we'll attach nodes.",
          "Loop while BOTH l1 and l2 have nodes:",
          "  • Compare l1.val and l2.val.",
          "  • Attach the smaller node to tail.next.",
          "  • Advance the pointer of whichever list we took from.",
          "  • Advance tail to the newly attached node.",
          "When loop ends, one list might have remaining nodes.",
          "Attach remaining nodes: tail.next = l1 if l1 else l2.",
          "Return dummy.next (skip the dummy, return actual merged list).",
          "Why dummy node? Without it, we'd need special handling for the first node.",
          "Reflect: O(n + m) time, O(1) space (we reuse existing nodes)."
        ],
        hints: [
          "The dummy node pattern is common - it eliminates edge case handling.",
          "We don't create new nodes, we just redirect existing pointers.",
          "When one list is exhausted, the other's remainder is already sorted!"
        ],
        complexity: "Time O(n + m) - total nodes in both lists, Space O(1) - reusing nodes.",
        resources: [
          { label: "LeetCode #21", url: "https://leetcode.com/problems/merge-two-sorted-lists/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=XIdigk956u0" }
        ]
      },
      {
        id: "linked-cycle",
        title: "Linked List Cycle",
        difficulty: "Easy",
        summary: "Fast and slow pointers will meet if there's a cycle.",
        goal: "Determine if a linked list has a cycle.",
        approach:
          "Floyd's algorithm: slow moves 1 step, fast moves 2 steps. If they meet, there's a cycle.",
        example: "head = [3,2,0,-4] with pos=1 → true (tail connects to node at index 1)",
        starter: "def has_cycle(head):\n    # Your code here\n    pass",
        steps: [
          "The classic tortoise and hare algorithm!",
          "Initialize: slow = head, fast = head.",
          "Loop while fast is not None AND fast.next is not None:",
          "  • Move slow one step: slow = slow.next.",
          "  • Move fast two steps: fast = fast.next.next.",
          "  • If slow == fast → They met! Cycle exists. Return True.",
          "If loop exits (fast reached end), no cycle exists. Return False.",
          "Why does this work? In a cycle, fast gains 1 node per iteration on slow.",
          "Eventually, fast 'laps' slow and they meet inside the cycle.",
          "Reflect: O(n) time (at most 2n steps), O(1) space - no hash set needed!"
        ],
        hints: [
          "If there's no cycle, fast will reach null first (it's faster).",
          "Inside a cycle, the distance between slow and fast decreases by 1 each step.",
          "We check fast AND fast.next to avoid null pointer errors."
        ],
        complexity: "Time O(n), Space O(1).",
        resources: [
          { label: "LeetCode #141", url: "https://leetcode.com/problems/linked-list-cycle/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=gBTe7lFR3vc" }
        ]
      }
    ],
  },
  {
    id: "trees",
    title: "Trees",
    stage: "Core",
    focus: "Master recursion and different traversal patterns.",
    lessons: [
      {
        id: "invert-tree",
        title: "Invert Binary Tree",
        difficulty: "Easy",
        summary: "Swap left and right children at every node recursively.",
        goal: "Return the tree with all left and right children swapped.",
        approach:
          "At each node, swap its children, then recursively invert both subtrees.",
        example: "[4,2,7,1,3,6,9] → [4,7,2,9,6,3,1]",
        starter: "def invert_tree(root):\n    # Your code here\n    pass",
        steps: [
          "Base case: If root is None, return None (empty tree is its own inverse).",
          "Swap: Exchange root.left and root.right.",
          "Recurse: Invert the left subtree → invert_tree(root.left).",
          "Recurse: Invert the right subtree → invert_tree(root.right).",
          "Return root (the same node, but with swapped children).",
          "That's it! The recursion handles everything.",
          "Trace through: After swapping, old-left is now right, old-right is now left.",
          "The recursive calls then handle swapping within those subtrees.",
          "Reflect: O(n) time - visit every node, O(h) space for recursion stack."
        ],
        hints: [
          "Think about what happens at a single node, then trust recursion.",
          "You can swap in Python with: a, b = b, a.",
          "BFS/iterative approach also works: use a queue, swap children at each level."
        ],
        complexity: "Time O(n) - visit all nodes, Space O(h) - recursion depth (h = height).",
        resources: [
          { label: "LeetCode #226", url: "https://leetcode.com/problems/invert-binary-tree/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=OnSn2XEQ4MY" }
        ]
      },
      {
        id: "max-depth",
        title: "Maximum Depth of Binary Tree",
        difficulty: "Easy",
        summary: "Depth = 1 + max(left_depth, right_depth).",
        goal: "Return the maximum depth (number of nodes on longest path from root to leaf).",
        approach:
          "Recursively find the depth of left and right subtrees. Return 1 + max of both.",
        example: "root = [3,9,20,null,null,15,7] → 3",
        starter: "def max_depth(root):\n    # Your code here\n    pass",
        steps: [
          "Base case: If root is None, return 0 (empty tree has depth 0).",
          "Recursively find depth of left subtree: left_depth = max_depth(root.left).",
          "Recursively find depth of right subtree: right_depth = max_depth(root.right).",
          "Current node adds 1 to the depth. Which subtree is deeper?",
          "Return 1 + max(left_depth, right_depth).",
          "The recursion 'bubbles up' depths from leaves to root.",
          "A leaf node returns 1 + max(0, 0) = 1.",
          "Its parent returns 1 + max(child_depths).",
          "Reflect: This is DFS. BFS approach counts levels instead."
        ],
        hints: [
          "Think bottom-up: what should a leaf return? What should a None return?",
          "You can also solve iteratively with BFS, counting levels.",
          "The depth of a tree with one node is 1, not 0."
        ],
        complexity: "Time O(n), Space O(h) for recursion stack.",
        resources: [
          { label: "LeetCode #104", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=hTM3phVI6YQ" }
        ]
      },
      {
        id: "validate-bst",
        title: "Validate Binary Search Tree",
        difficulty: "Medium",
        summary: "Each node must be within valid bounds passed from ancestors.",
        goal: "Return true if the binary tree is a valid BST.",
        approach:
          "DFS with bounds. Each node must be greater than lower bound and less than upper bound.",
        example: "[2,1,3] → true | [5,1,4,null,null,3,6] → false (4 is wrong)",
        starter: "def is_valid_bst(root):\n    # Your code here\n    pass",
        steps: [
          "BST property: For any node, ALL left descendants < node < ALL right descendants.",
          "Just checking immediate children isn't enough! We need global constraints.",
          "Approach: Pass down valid ranges (lower_bound, upper_bound) as we traverse.",
          "Create helper function: validate(node, low, high).",
          "Base case: If node is None, return True (empty tree is valid).",
          "Check: Is node.val within bounds (low < node.val < high)?",
          "If not, return False - BST property violated!",
          "Recurse left: validate(node.left, low, node.val) - left must be less than current.",
          "Recurse right: validate(node.right, node.val, high) - right must be greater than current.",
          "Return True only if both subtrees are valid.",
          "Initial call: validate(root, -infinity, infinity).",
          "Reflect: The bounds tighten as we go deeper. Each node inherits ancestor constraints."
        ],
        hints: [
          "Use float('-inf') and float('inf') as initial bounds.",
          "Common mistake: only comparing with parent. Need to compare with ALL ancestors.",
          "In-order traversal of valid BST produces sorted sequence - alternative approach!"
        ],
        complexity: "Time O(n), Space O(h) for recursion.",
        resources: [
          { label: "LeetCode #98", url: "https://leetcode.com/problems/validate-binary-search-tree/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=s6ATEkipzow" }
        ]
      }
    ],
  },
  {
    id: "graphs",
    title: "Graphs",
    stage: "Advanced",
    focus: "Navigate connected structures with DFS, BFS, and cycle detection.",
    lessons: [
      {
        id: "num-islands",
        title: "Number of Islands",
        difficulty: "Medium",
        summary: "DFS/BFS from each unvisited land cell, mark entire island as visited.",
        goal: "Count the number of islands (connected regions of '1's) in a grid.",
        approach:
          "When you find land ('1'), run DFS to mark the entire island visited. Count how many times you start a new DFS.",
        example: "grid = [['1','1','0'],['1','0','0'],['0','0','1']] → 2",
        starter: "def num_islands(grid):\n    # Your code here\n    pass",
        steps: [
          "Understand: An island is a group of '1's connected horizontally or vertically.",
          "Strategy: Every time we find new land, that's a new island. Explore it fully.",
          "Initialize island_count = 0.",
          "Loop through each cell in the grid.",
          "If cell is '1' (land):",
          "  • Increment island_count (found a new island).",
          "  • Run DFS/BFS to mark entire island as visited.",
          "DFS function: Mark current cell as '0' (visited/sunk).",
          "  • Check bounds and if it's land before recursing.",
          "  • Recurse in all 4 directions: up, down, left, right.",
          "Continue scanning grid. Already-visited land won't trigger new count.",
          "Return island_count.",
          "Reflect: We 'sink' islands as we count them to avoid double-counting."
        ],
        hints: [
          "Modifying the grid to '0' serves as our 'visited' marker - no extra space!",
          "If you can't modify input, use a separate visited set.",
          "BFS works too - use a queue instead of recursion."
        ],
        complexity: "Time O(m×n), Space O(m×n) for recursion stack in worst case.",
        resources: [
          { label: "LeetCode #200", url: "https://leetcode.com/problems/number-of-islands/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=pV2kpPD66nE" }
        ]
      },
      {
        id: "clone-graph",
        title: "Clone Graph",
        difficulty: "Medium",
        summary: "DFS/BFS with a map from original to cloned nodes.",
        goal: "Return a deep copy of an undirected graph.",
        approach:
          "Use a hash map to track cloned nodes. DFS through graph, cloning as you go.",
        example: "graph = [[2,4],[1,3],[2,4],[1,3]] → same structure, new nodes",
        starter: "def clone_graph(node):\n    # Your code here\n    pass",
        steps: [
          "Challenge: Nodes reference other nodes. We need to clone without infinite loops.",
          "Solution: Use a map {original_node: cloned_node} to track what we've cloned.",
          "Base case: If node is None, return None.",
          "Check map: If node already cloned, return the clone (avoid re-cloning).",
          "Create clone: Make a new node with same value.",
          "Store in map: old_to_new[node] = clone (before recursing to handle cycles).",
          "Clone neighbors: For each neighbor, recursively clone and add to clone.neighbors.",
          "Return the clone of the starting node.",
          "Key: Store in map BEFORE recursing. This handles cycles correctly.",
          "Reflect: The map serves dual purpose: visited tracking AND clone lookup."
        ],
        hints: [
          "The graph can have cycles - the map prevents infinite recursion.",
          "BFS also works: clone level by level using a queue.",
          "Each cloned node should have cloned neighbors, not original neighbors!"
        ],
        complexity: "Time O(V + E), Space O(V) for the clone map.",
        resources: [
          { label: "LeetCode #133", url: "https://leetcode.com/problems/clone-graph/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=mQeF6bN8hMk" }
        ]
      },
      {
        id: "course-schedule",
        title: "Course Schedule",
        difficulty: "Medium",
        summary: "Detect cycle in directed graph using DFS with three states.",
        goal: "Determine if you can finish all courses (no circular prerequisites).",
        approach:
          "Build a graph. Use DFS with visiting/visited states. Cycle means impossible.",
        example: "numCourses = 2, prerequisites = [[1,0]] → true (take 0 then 1)",
        starter: "def can_finish(num_courses, prerequisites):\n    # Your code here\n    pass",
        steps: [
          "Model as graph: course → list of prerequisites (or dependencies).",
          "If there's a cycle: course A needs B needs C needs A - impossible!",
          "Use three states: UNVISITED, VISITING (in current path), VISITED (fully processed).",
          "Build adjacency list from prerequisites.",
          "DFS function for each course:",
          "  • If VISITING → cycle detected! Return False.",
          "  • If VISITED → already processed, skip. Return True.",
          "  • Mark as VISITING (starting to explore).",
          "  • DFS all prerequisites. If any return False, propagate failure.",
          "  • Mark as VISITED (fully explored, no cycle from here).",
          "  • Return True.",
          "Run DFS from each course. If all return True, we can finish.",
          "Reflect: VISITING catches back-edges (cycles). VISITED prevents re-work."
        ],
        hints: [
          "A cycle means: while exploring A, we reach A again before finishing A.",
          "Alternative: topological sort with Kahn's algorithm (BFS + in-degree).",
          "The three-state approach is called 'graph coloring' for cycle detection."
        ],
        complexity: "Time O(V + E), Space O(V + E) for graph and recursion.",
        resources: [
          { label: "LeetCode #207", url: "https://leetcode.com/problems/course-schedule/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=EgI5nU9etnU" }
        ]
      }
    ],
  },
  {
    id: "dynamic-programming",
    title: "Dynamic Programming",
    stage: "Advanced",
    focus: "Break down problems into overlapping subproblems and build solutions incrementally.",
    lessons: [
      {
        id: "climbing-stairs",
        title: "Climbing Stairs",
        difficulty: "Easy",
        summary: "It's Fibonacci in disguise!",
        goal: "Count the number of distinct ways to climb n stairs (1 or 2 steps at a time).",
        approach:
          "ways(n) = ways(n-1) + ways(n-2). Build from bottom up.",
        example: "n = 3 → 3 ways: (1+1+1), (1+2), (2+1)",
        starter: "def climb_stairs(n):\n    # Your code here\n    pass",
        steps: [
          "Think recursively: To reach step n, I came from either step n-1 or step n-2.",
          "So ways(n) = ways(n-1) + ways(n-2). That's Fibonacci!",
          "Base cases: ways(1) = 1, ways(2) = 2.",
          "Naive recursion is O(2^n). We need to optimize.",
          "DP approach: Build up from small cases.",
          "Initialize: prev2 = 1 (ways to step 1), prev1 = 2 (ways to step 2).",
          "For i from 3 to n:",
          "  • current = prev1 + prev2",
          "  • Shift: prev2 = prev1, prev1 = current",
          "Return prev1 (or handle n=1 edge case).",
          "We only need the last two values, so O(1) space!",
          "Reflect: DP = recursion + memoization. Here we optimized to iterative."
        ],
        hints: [
          "Write out the first few values: 1, 2, 3, 5, 8... recognize the pattern?",
          "This is a classic 'count ways' problem - think about what your last step was.",
          "Edge case: what if n = 1? Only one way: one step."
        ],
        complexity: "Time O(n), Space O(1).",
        resources: [
          { label: "LeetCode #70", url: "https://leetcode.com/problems/climbing-stairs/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=Y0lT9Fck7qI" }
        ]
      },
      {
        id: "house-robber",
        title: "House Robber",
        difficulty: "Medium",
        summary: "At each house: max(skip, rob + prev_prev).",
        goal: "Maximize money robbed without robbing adjacent houses.",
        approach:
          "dp[i] = max(dp[i-1], dp[i-2] + nums[i]). Either skip this house or rob it.",
        example: "nums = [1, 2, 3, 1] → 4 (rob houses 0 and 2: 1 + 3)",
        starter: "def rob(nums):\n    # Your code here\n    pass",
        steps: [
          "Constraint: Can't rob adjacent houses. Must skip at least one between robberies.",
          "At house i, two choices:",
          "  1. Skip it: Best is same as best up to house i-1.",
          "  2. Rob it: Get nums[i] + best up to house i-2 (skipped i-1).",
          "dp[i] = max(dp[i-1], dp[i-2] + nums[i]).",
          "We only need the last two values, so optimize to O(1) space.",
          "Initialize: prev2 = 0 (best before any house), prev1 = nums[0] (best through house 0).",
          "For each house from index 1:",
          "  • current = max(prev1, prev2 + nums[i])",
          "  • Shift: prev2 = prev1, prev1 = current",
          "Return prev1.",
          "Reflect: This is 'take or skip' pattern, very common in DP."
        ],
        hints: [
          "Think of it as: include this item or exclude it?",
          "If you rob house i, your previous robbery must be from house i-2 or earlier.",
          "Edge cases: 1 house, 2 houses."
        ],
        complexity: "Time O(n), Space O(1).",
        resources: [
          { label: "LeetCode #198", url: "https://leetcode.com/problems/house-robber/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=73r3KWiEvyk" }
        ]
      },
      {
        id: "lis",
        title: "Longest Increasing Subsequence",
        difficulty: "Medium",
        summary: "For each element, check all previous elements for extension.",
        goal: "Return the length of the longest strictly increasing subsequence.",
        approach:
          "dp[i] = length of LIS ending at index i. Check all j < i where nums[j] < nums[i].",
        example: "nums = [10,9,2,5,3,7,101,18] → 4 ([2,3,7,101])",
        starter: "def length_of_lis(nums):\n    # Your code here\n    pass",
        steps: [
          "Key Insight: dp[i] = longest increasing subsequence ending at index i.",
          "For each i, look at all j < i. If nums[j] < nums[i], we can extend that subsequence.",
          "dp[i] = 1 + max(dp[j]) for all valid j, or just 1 if no valid j.",
          "Initialize: dp = [1] * n (each element is at least a subsequence of length 1).",
          "Nested loops: For each i from 1 to n-1:",
          "  • For each j from 0 to i-1:",
          "    • If nums[j] < nums[i]: dp[i] = max(dp[i], dp[j] + 1)",
          "Answer is max(dp) - the best LIS ending at any position.",
          "This is O(n²). There's an O(n log n) solution using binary search!",
          "Reflect: The key is defining dp[i] carefully. What does it represent?"
        ],
        hints: [
          "The subsequence doesn't have to be contiguous - elements can be skipped.",
          "Think about what happens when you see a new element: which previous elements can it extend?",
          "For O(n log n): maintain a 'patience sorting' array."
        ],
        complexity: "Time O(n²) for basic DP, O(n log n) with binary search optimization. Space O(n).",
        resources: [
          { label: "LeetCode #300", url: "https://leetcode.com/problems/longest-increasing-subsequence/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=cjWnW0hdF1Y" }
        ]
      },
      {
        id: "coin-change",
        title: "Coin Change",
        difficulty: "Medium",
        summary: "Try each coin, take minimum.",
        goal: "Return the fewest coins needed to make the amount (or -1 if impossible).",
        approach:
          "dp[i] = minimum coins for amount i. For each coin, dp[i] = min(dp[i], dp[i-coin] + 1).",
        example: "coins = [1, 2, 5], amount = 11 → 3 (5 + 5 + 1)",
        starter: "def coin_change(coins, amount):\n    # Your code here\n    pass",
        steps: [
          "Classic unbounded knapsack variant. We can use each coin unlimited times.",
          "Define: dp[i] = minimum coins needed for amount i.",
          "Initialize: dp[0] = 0 (zero coins for amount 0).",
          "Initialize: dp[1..amount] = infinity (impossible until proven otherwise).",
          "For each amount from 1 to target:",
          "  • For each coin:",
          "    • If coin <= current_amount:",
          "      • dp[amount] = min(dp[amount], dp[amount - coin] + 1)",
          "If dp[amount] is still infinity, return -1 (impossible).",
          "Otherwise return dp[amount].",
          "Why does this work? For each amount, try using each coin as the 'last coin'.",
          "Reflect: Build solutions for small amounts, use them for larger amounts."
        ],
        hints: [
          "Think: if I use coin c, I need dp[amount - c] coins for the remainder.",
          "Use float('inf') as initial value, but return -1 if answer is still inf.",
          "Order of loops: outer amount, inner coins (or vice versa - both work here)."
        ],
        complexity: "Time O(amount × coins), Space O(amount).",
        resources: [
          { label: "LeetCode #322", url: "https://leetcode.com/problems/coin-change/" },
          { label: "NeetCode Video", url: "https://www.youtube.com/watch?v=H9bfqozjoqs" }
        ]
      }
    ],
  },
];

// Storage keys
const STORAGE_KEYS = {
  progress: "neetcode-roadmap-progress",
  active: "neetcode-roadmap-active",
  notes: "neetcode-roadmap-notes",
  bookmarks: "neetcode-roadmap-bookmarks",
  streak: "neetcode-roadmap-streak",
  lastVisit: "neetcode-roadmap-lastvisit",
  timer: "neetcode-roadmap-timer"
};

// App state
const state = {
  activeModuleId: localStorage.getItem(STORAGE_KEYS.active) || roadmap[0].id,
  filter: "all",
  focusLessonId: null,
  scrollToFocus: false,
  progress: loadJSON(STORAGE_KEYS.progress, {}),
  notes: loadJSON(STORAGE_KEYS.notes, {}),
  bookmarks: loadJSON(STORAGE_KEYS.bookmarks, {}),
  streak: loadJSON(STORAGE_KEYS.streak, { count: 0, lastDate: null }),
  searchQuery: "",
  timerSeconds: 0,
  timerRunning: false,
  timerInterval: null
};

// DOM Elements
const elements = {
  moduleList: document.getElementById("module-list"),
  lessonList: document.getElementById("lesson-list"),
  moduleTitle: document.getElementById("module-title"),
  moduleStage: document.getElementById("module-stage"),
  moduleFocus: document.getElementById("module-focus"),
  moduleCount: document.getElementById("module-count"),
  statTotal: document.getElementById("stat-total"),
  statComplete: document.getElementById("stat-complete"),
  statPercent: document.getElementById("stat-percent"),
  progressFill: document.getElementById("progress-fill"),
  focusTitle: document.getElementById("focus-title"),
  focusDetail: document.getElementById("focus-detail"),
  focusJump: document.getElementById("focus-jump"),
  shuffleFocus: document.getElementById("shuffle-focus"),
  startRoadmap: document.getElementById("start-roadmap"),
  searchInput: document.getElementById("search-input"),
  streakCount: document.getElementById("streak-count"),
  timerTime: document.getElementById("timer-time"),
  timerStart: document.getElementById("timer-start"),
  timerReset: document.getElementById("timer-reset")
};

// Utility functions
function loadJSON(key, defaultValue) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getLessonId(moduleId, lessonId) {
  return `${moduleId}:${lessonId}`;
}

// Progress functions
function getLessonProgress(moduleId, lessonId) {
  return Boolean(state.progress[getLessonId(moduleId, lessonId)]);
}

function setLessonProgress(moduleId, lessonId, done) {
  const key = getLessonId(moduleId, lessonId);
  if (done) {
    state.progress[key] = true;
  } else {
    delete state.progress[key];
  }
  saveJSON(STORAGE_KEYS.progress, state.progress);
}

// Notes functions
function getLessonNotes(moduleId, lessonId) {
  return state.notes[getLessonId(moduleId, lessonId)] || "";
}

function setLessonNotes(moduleId, lessonId, notes) {
  const key = getLessonId(moduleId, lessonId);
  if (notes.trim()) {
    state.notes[key] = notes;
  } else {
    delete state.notes[key];
  }
  saveJSON(STORAGE_KEYS.notes, state.notes);
}

// Bookmark functions
function isBookmarked(moduleId, lessonId) {
  return Boolean(state.bookmarks[getLessonId(moduleId, lessonId)]);
}

function toggleBookmark(moduleId, lessonId) {
  const key = getLessonId(moduleId, lessonId);
  if (state.bookmarks[key]) {
    delete state.bookmarks[key];
  } else {
    state.bookmarks[key] = true;
  }
  saveJSON(STORAGE_KEYS.bookmarks, state.bookmarks);
}

// Streak functions
function updateStreak() {
  const today = new Date().toDateString();
  const lastVisit = state.streak.lastDate;
  
  if (lastVisit === today) {
    // Already visited today
    return;
  }
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  
  if (lastVisit === yesterday.toDateString()) {
    // Visited yesterday, increment streak
    state.streak.count += 1;
  } else if (lastVisit !== today) {
    // Streak broken, reset to 1
    state.streak.count = 1;
  }
  
  state.streak.lastDate = today;
  saveJSON(STORAGE_KEYS.streak, state.streak);
}

// Timer functions
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateTimerDisplay() {
  if (elements.timerTime) {
    elements.timerTime.textContent = formatTime(state.timerSeconds);
  }
}

function startTimer() {
  if (state.timerRunning) return;
  state.timerRunning = true;
  elements.timerStart.textContent = "⏸";
  state.timerInterval = setInterval(() => {
    state.timerSeconds++;
    updateTimerDisplay();
  }, 1000);
}

function pauseTimer() {
  state.timerRunning = false;
  elements.timerStart.textContent = "▶";
  clearInterval(state.timerInterval);
}

function resetTimer() {
  pauseTimer();
  state.timerSeconds = 0;
  updateTimerDisplay();
}

function toggleTimer() {
  if (state.timerRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

// Stats calculation
function getTotals() {
  let total = 0;
  let completed = 0;
  roadmap.forEach((module) => {
    module.lessons.forEach((lesson) => {
      total += 1;
      if (getLessonProgress(module.id, lesson.id)) {
        completed += 1;
      }
    });
  });
  return { total, completed };
}

// Render functions
function renderStats() {
  const { total, completed } = getTotals();
  elements.statTotal.textContent = total;
  elements.statComplete.textContent = completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  elements.statPercent.textContent = `${percent}%`;
  elements.progressFill.style.width = `${percent}%`;
}

function renderStreak() {
  if (elements.streakCount) {
    elements.streakCount.textContent = state.streak.count;
  }
}

function getStageClass(stage) {
  return stage.toLowerCase().replace(/\s+/g, '-');
}

function renderModules() {
  elements.moduleList.innerHTML = roadmap
    .map((module) => {
      const completed = module.lessons.filter((lesson) =>
        getLessonProgress(module.id, lesson.id)
      ).length;
      const total = module.lessons.length;
      const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
      const stageClass = getStageClass(module.stage);
      
      return `
        <li class="module ${module.id === state.activeModuleId ? "is-active" : ""}" 
            data-module-id="${module.id}">
          <div class="module-title">${module.title}</div>
          <div class="module-meta">
            <span>${completed} / ${total} problems</span>
            <span class="stage-chip ${stageClass}">${module.stage}</span>
          </div>
          <div class="module-progress">
            <div class="module-progress-fill" style="width: ${percent}%"></div>
          </div>
        </li>
      `;
    })
    .join("");
}

function renderLessons() {
  const active = roadmap.find((module) => module.id === state.activeModuleId);
  if (!active) return;

  elements.moduleTitle.textContent = active.title;
  elements.moduleStage.textContent = active.stage;
  elements.moduleFocus.textContent = active.focus;

  let lessons = active.lessons;
  
  // Apply filters
  if (state.filter === "done") {
    lessons = lessons.filter((l) => getLessonProgress(active.id, l.id));
  } else if (state.filter === "open") {
    lessons = lessons.filter((l) => !getLessonProgress(active.id, l.id));
  } else if (state.filter === "bookmarked") {
    lessons = lessons.filter((l) => isBookmarked(active.id, l.id));
  }
  
  // Apply search
  if (state.searchQuery) {
    const query = state.searchQuery.toLowerCase();
    lessons = lessons.filter((l) =>
      l.title.toLowerCase().includes(query) ||
      l.summary.toLowerCase().includes(query)
    );
  }

  const completed = active.lessons.filter((lesson) =>
    getLessonProgress(active.id, lesson.id)
  ).length;
  elements.moduleCount.textContent = `${completed} / ${active.lessons.length}`;

  if (lessons.length === 0) {
    elements.lessonList.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 40px;">No problems match your filter.</p>`;
    return;
  }

  elements.lessonList.innerHTML = lessons
    .map((lesson) => {
      const done = getLessonProgress(active.id, lesson.id);
      const bookmarked = isBookmarked(active.id, lesson.id);
      const notes = getLessonNotes(active.id, lesson.id);
      const lessonKey = getLessonId(active.id, lesson.id);
      const open = state.focusLessonId === lessonKey ? "open" : "";

      return `
        <details class="lesson" data-lesson-id="${lessonKey}" ${open}>
          <summary>
            <label class="check">
              <input type="checkbox" data-task-check="${lessonKey}" ${done ? "checked" : ""} />
            </label>
            <div class="lesson-title">
              <h3>${lesson.title}</h3>
              <p>${lesson.summary}</p>
            </div>
            <span class="tag" data-difficulty="${lesson.difficulty}">${lesson.difficulty}</span>
            <button class="bookmark-btn ${bookmarked ? 'is-bookmarked' : ''}" 
                    data-bookmark="${lessonKey}" title="Save for later">
              ${bookmarked ? '★' : '☆'}
            </button>
          </summary>
          <div class="lesson-body">
            <div class="lesson-grid">
              <div>
                <h4>🎯 Goal</h4>
                <p>${lesson.goal}</p>
              </div>
              <div>
                <h4>💡 Approach</h4>
                <p>${lesson.approach}</p>
              </div>
              <div>
                <h4>📋 Example</h4>
                <p>${escapeHtml(lesson.example)}</p>
              </div>
              <div>
                <h4>⏱️ Complexity</h4>
                <p>${lesson.complexity}</p>
              </div>
            </div>
            
            ${renderSteps(lesson.steps)}
            ${renderHints(lesson.hints)}
            ${renderCode("Starter Code", lesson.starter)}
            ${renderNotes(active.id, lesson.id, notes)}
            ${renderResources(lesson.resources)}
          </div>
        </details>
      `;
    })
    .join("");

  if (state.focusLessonId && state.scrollToFocus) {
    const target = document.querySelector(`[data-lesson-id="${state.focusLessonId}"]`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      state.scrollToFocus = false;
    }
  }
}

function renderSteps(steps) {
  const items = Array.isArray(steps) ? steps : [];
  if (!items.length) {
    return `
      <div class="steps-section">
        <h4>📝 Guided Steps</h4>
        <p>No guided steps available yet.</p>
      </div>
    `;
  }
  
  const list = items
    .map((step, i) => `
      <li>
        <span class="step-number">${i + 1}</span>
        <span>${escapeHtml(step)}</span>
      </li>
    `)
    .join("");
    
  return `
    <div class="steps-section">
      <h4>📝 Guided Steps</h4>
      <ol class="step-list">${list}</ol>
    </div>
  `;
}

function renderHints(hints) {
  const items = Array.isArray(hints) ? hints : [];
  if (!items.length) return "";
  
  const hintList = items
    .map((hint, i) => `
      <details class="hint">
        <summary>Hint ${i + 1}</summary>
        <p>${escapeHtml(hint)}</p>
      </details>
    `)
    .join("");
    
  return `
    <div class="hints-section">
      <h4>💡 Progressive Hints</h4>
      ${hintList}
    </div>
  `;
}

function renderCode(label, code) {
  return `
    <div class="code-section">
      <h4>💻 ${label}</h4>
      <pre class="code-block"><code>${escapeHtml(code)}</code></pre>
    </div>
  `;
}

function renderNotes(moduleId, lessonId, notes) {
  const key = getLessonId(moduleId, lessonId);
  return `
    <div class="notes-section">
      <h4>📓 Your Notes</h4>
      <textarea class="notes-textarea" 
                data-notes="${key}" 
                placeholder="Add your own notes, insights, or reminders...">${escapeHtml(notes)}</textarea>
    </div>
  `;
}

function renderResources(resources) {
  const items = Array.isArray(resources) ? resources : [];
  if (!items.length) return "";
  
  const links = items
    .map((r) => `
      <a href="${r.url}" target="_blank" rel="noopener" class="resource-link">
        🔗 ${r.label}
      </a>
    `)
    .join("");
    
  return `
    <div class="resources-section">
      ${links}
    </div>
  `;
}

function renderFocus(forceNew = false) {
  const openLessons = [];
  const allLessons = [];

  roadmap.forEach((module) => {
    module.lessons.forEach((lesson) => {
      const lessonKey = getLessonId(module.id, lesson.id);
      const entry = {
        lessonKey,
        moduleId: module.id,
        moduleTitle: module.title,
        title: lesson.title,
        summary: lesson.summary,
        difficulty: lesson.difficulty
      };
      allLessons.push(entry);
      if (!getLessonProgress(module.id, lesson.id)) {
        openLessons.push(entry);
      }
    });
  });

  const findLesson = (key) => allLessons.find((lesson) => lesson.lessonKey === key);
  let choice = !forceNew && state.focusLessonId ? findLesson(state.focusLessonId) : null;

  if (choice && openLessons.length) {
    const isDone = !openLessons.find((lesson) => lesson.lessonKey === choice.lessonKey);
    if (isDone) choice = null;
  }

  const pickFrom = openLessons.length ? openLessons : allLessons;

  if (!choice && pickFrom.length) {
    choice = pickFrom[Math.floor(Math.random() * pickFrom.length)];
  }

  if (!choice) {
    elements.focusTitle.textContent = "No lessons found";
    elements.focusDetail.textContent = "Add lessons to the roadmap to begin.";
    elements.focusJump.disabled = true;
    return;
  }

  state.focusLessonId = choice.lessonKey;
  elements.focusJump.disabled = false;
  elements.focusTitle.textContent = `${choice.title}`;
  elements.focusDetail.textContent = `${choice.moduleTitle} • ${choice.difficulty} • ${choice.summary}`;
  elements.focusJump.dataset.moduleId = choice.moduleId;
}

function render() {
  renderStats();
  renderModules();
  renderStreak();
  renderFocus();
  renderLessons();
  updateTimerDisplay();
}

// Event Listeners
elements.moduleList.addEventListener("click", (event) => {
  const item = event.target.closest(".module");
  if (!item) return;
  state.activeModuleId = item.dataset.moduleId;
  state.focusLessonId = null;
  localStorage.setItem(STORAGE_KEYS.active, state.activeModuleId);
  render();
});

elements.lessonList.addEventListener("change", (event) => {
  const input = event.target;
  
  // Handle checkbox
  if (input.matches("[data-task-check]")) {
    const [moduleId, lessonId] = input.dataset.taskCheck.split(":");
    setLessonProgress(moduleId, lessonId, input.checked);
    render();
    return;
  }
});

// Notes auto-save
elements.lessonList.addEventListener("input", (event) => {
  const textarea = event.target;
  if (textarea.matches("[data-notes]")) {
    const [moduleId, lessonId] = textarea.dataset.notes.split(":");
    setLessonNotes(moduleId, lessonId, textarea.value);
  }
});

// Bookmark click
elements.lessonList.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-bookmark]");
  if (!btn) return;
  event.preventDefault();
  event.stopPropagation();
  const [moduleId, lessonId] = btn.dataset.bookmark.split(":");
  toggleBookmark(moduleId, lessonId);
  render();
});

// Filter buttons
const filters = document.querySelectorAll(".filter");
filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");
    state.filter = button.dataset.filter;
    render();
  });
});

// Search
if (elements.searchInput) {
  elements.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    render();
  });
}

// Timer controls
if (elements.timerStart) {
  elements.timerStart.addEventListener("click", toggleTimer);
}
if (elements.timerReset) {
  elements.timerReset.addEventListener("click", resetTimer);
}

// Navigation buttons
elements.shuffleFocus.addEventListener("click", () => {
  renderFocus(true);
});

elements.focusJump.addEventListener("click", () => {
  if (!state.focusLessonId) return;
  const moduleId = elements.focusJump.dataset.moduleId || roadmap[0].id;
  state.activeModuleId = moduleId;
  localStorage.setItem(STORAGE_KEYS.active, state.activeModuleId);
  state.scrollToFocus = true;
  render();
});

elements.startRoadmap.addEventListener("click", () => {
  state.activeModuleId = roadmap[0].id;
  localStorage.setItem(STORAGE_KEYS.active, state.activeModuleId);
  state.filter = "all";
  filters.forEach((btn) => btn.classList.remove("is-active"));
  filters[0].classList.add("is-active");
  render();
  
  // Scroll to roadmap section
  const layout = document.querySelector(".layout");
  if (layout) {
    layout.scrollIntoView({ behavior: "smooth" });
  }
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + K for search
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    elements.searchInput?.focus();
  }
  
  // Escape to clear search
  if (e.key === "Escape" && document.activeElement === elements.searchInput) {
    elements.searchInput.value = "";
    state.searchQuery = "";
    elements.searchInput.blur();
    render();
  }
});

// Initialize
updateStreak();
render();

// Welcome message in console
console.log(`
🎯 NeetCode Roadmap Lab
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Combining FreeCodeCamp's learning approach
with LeetCode's problem-solving methodology.

📚 ${roadmap.length} modules loaded
📝 ${roadmap.reduce((acc, m) => acc + m.lessons.length, 0)} problems ready

Happy coding! 🚀
`);
