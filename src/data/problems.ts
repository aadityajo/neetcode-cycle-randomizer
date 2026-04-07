// ============================================================
// NeetCode 150 Problem Dataset
// ============================================================
// This is the single source of truth for the problem list.
// To swap in the full NeetCode 150 dataset, replace the PROBLEMS
// array below. Each problem must conform to the Problem interface:
//   { id, title, category, difficulty, url }
//
// Categories used by NeetCode 150:
//   Arrays & Hashing, Two Pointers, Sliding Window, Stack,
//   Binary Search, Linked List, Trees, Tries, Heap / Priority Queue,
//   Backtracking, Graphs, Advanced Graphs, 1-D Dynamic Programming,
//   2-D Dynamic Programming, Greedy, Intervals, Math & Geometry,
//   Bit Manipulation
// ============================================================

import type { Problem } from '@/types'

export const PROBLEMS: Problem[] = [
  // ── Arrays & Hashing ──────────────────────────────────────
  { id: '1',   title: 'Contains Duplicate',              category: 'Arrays & Hashing',           difficulty: 'Easy',   url: 'https://leetcode.com/problems/contains-duplicate/' },
  { id: '2',   title: 'Valid Anagram',                   category: 'Arrays & Hashing',           difficulty: 'Easy',   url: 'https://leetcode.com/problems/valid-anagram/' },
  { id: '3',   title: 'Two Sum',                         category: 'Arrays & Hashing',           difficulty: 'Easy',   url: 'https://leetcode.com/problems/two-sum/' },
  { id: '4',   title: 'Group Anagrams',                  category: 'Arrays & Hashing',           difficulty: 'Medium', url: 'https://leetcode.com/problems/group-anagrams/' },
  { id: '5',   title: 'Top K Frequent Elements',         category: 'Arrays & Hashing',           difficulty: 'Medium', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
  { id: '6',   title: 'Encode and Decode Strings',       category: 'Arrays & Hashing',           difficulty: 'Medium', url: 'https://neetcode.io/problems/string-encode-and-decode' },
  { id: '7',   title: 'Product of Array Except Self',    category: 'Arrays & Hashing',           difficulty: 'Medium', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
  { id: '8',   title: 'Valid Sudoku',                    category: 'Arrays & Hashing',           difficulty: 'Medium', url: 'https://leetcode.com/problems/valid-sudoku/' },
  { id: '9',   title: 'Longest Consecutive Sequence',    category: 'Arrays & Hashing',           difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-consecutive-sequence/' },

  // ── Two Pointers ──────────────────────────────────────────
  { id: '10',  title: 'Valid Palindrome',                category: 'Two Pointers',               difficulty: 'Easy',   url: 'https://leetcode.com/problems/valid-palindrome/' },
  { id: '11',  title: 'Two Sum II Input Array Is Sorted',category: 'Two Pointers',               difficulty: 'Medium', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
  { id: '12',  title: '3Sum',                            category: 'Two Pointers',               difficulty: 'Medium', url: 'https://leetcode.com/problems/3sum/' },
  { id: '13',  title: 'Container With Most Water',       category: 'Two Pointers',               difficulty: 'Medium', url: 'https://leetcode.com/problems/container-with-most-water/' },
  { id: '14',  title: 'Trapping Rain Water',             category: 'Two Pointers',               difficulty: 'Hard',   url: 'https://leetcode.com/problems/trapping-rain-water/' },

  // ── Sliding Window ────────────────────────────────────────
  { id: '15',  title: 'Best Time to Buy and Sell Stock', category: 'Sliding Window',             difficulty: 'Easy',   url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
  { id: '16',  title: 'Longest Substring Without Repeating Characters', category: 'Sliding Window', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
  { id: '17',  title: 'Longest Repeating Character Replacement', category: 'Sliding Window',    difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/' },
  { id: '18',  title: 'Permutation in String',           category: 'Sliding Window',             difficulty: 'Medium', url: 'https://leetcode.com/problems/permutation-in-string/' },
  { id: '19',  title: 'Minimum Window Substring',        category: 'Sliding Window',             difficulty: 'Hard',   url: 'https://leetcode.com/problems/minimum-window-substring/' },
  { id: '20',  title: 'Sliding Window Maximum',          category: 'Sliding Window',             difficulty: 'Hard',   url: 'https://leetcode.com/problems/sliding-window-maximum/' },

  // ── Stack ─────────────────────────────────────────────────
  { id: '21',  title: 'Valid Parentheses',               category: 'Stack',                      difficulty: 'Easy',   url: 'https://leetcode.com/problems/valid-parentheses/' },
  { id: '22',  title: 'Min Stack',                       category: 'Stack',                      difficulty: 'Medium', url: 'https://leetcode.com/problems/min-stack/' },
  { id: '23',  title: 'Evaluate Reverse Polish Notation', category: 'Stack',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/' },
  { id: '24',  title: 'Generate Parentheses',            category: 'Stack',                      difficulty: 'Medium', url: 'https://leetcode.com/problems/generate-parentheses/' },
  { id: '25',  title: 'Daily Temperatures',              category: 'Stack',                      difficulty: 'Medium', url: 'https://leetcode.com/problems/daily-temperatures/' },
  { id: '26',  title: 'Car Fleet',                       category: 'Stack',                      difficulty: 'Medium', url: 'https://leetcode.com/problems/car-fleet/' },
  { id: '27',  title: 'Largest Rectangle in Histogram',  category: 'Stack',                      difficulty: 'Hard',   url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' },

  // ── Binary Search ─────────────────────────────────────────
  { id: '28',  title: 'Binary Search',                   category: 'Binary Search',              difficulty: 'Easy',   url: 'https://leetcode.com/problems/binary-search/' },
  { id: '29',  title: 'Search a 2D Matrix',              category: 'Binary Search',              difficulty: 'Medium', url: 'https://leetcode.com/problems/search-a-2d-matrix/' },
  { id: '30',  title: 'Koko Eating Bananas',             category: 'Binary Search',              difficulty: 'Medium', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
  { id: '31',  title: 'Find Minimum in Rotated Sorted Array', category: 'Binary Search',        difficulty: 'Medium', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
  { id: '32',  title: 'Search in Rotated Sorted Array',  category: 'Binary Search',              difficulty: 'Medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
  { id: '33',  title: 'Time Based Key-Value Store',      category: 'Binary Search',              difficulty: 'Medium', url: 'https://leetcode.com/problems/time-based-key-value-store/' },
  { id: '34',  title: 'Median of Two Sorted Arrays',     category: 'Binary Search',              difficulty: 'Hard',   url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' },

  // ── Linked List ───────────────────────────────────────────
  { id: '35',  title: 'Reverse Linked List',             category: 'Linked List',                difficulty: 'Easy',   url: 'https://leetcode.com/problems/reverse-linked-list/' },
  { id: '36',  title: 'Merge Two Sorted Lists',          category: 'Linked List',                difficulty: 'Easy',   url: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
  { id: '37',  title: 'Reorder List',                    category: 'Linked List',                difficulty: 'Medium', url: 'https://leetcode.com/problems/reorder-list/' },
  { id: '38',  title: 'Remove Nth Node From End of List',category: 'Linked List',                difficulty: 'Medium', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' },
  { id: '39',  title: 'Copy List with Random Pointer',   category: 'Linked List',                difficulty: 'Medium', url: 'https://leetcode.com/problems/copy-list-with-random-pointer/' },
  { id: '40',  title: 'Add Two Numbers',                 category: 'Linked List',                difficulty: 'Medium', url: 'https://leetcode.com/problems/add-two-numbers/' },
  { id: '41',  title: 'Linked List Cycle',               category: 'Linked List',                difficulty: 'Easy',   url: 'https://leetcode.com/problems/linked-list-cycle/' },
  { id: '42',  title: 'Find the Duplicate Number',       category: 'Linked List',                difficulty: 'Medium', url: 'https://leetcode.com/problems/find-the-duplicate-number/' },
  { id: '43',  title: 'LRU Cache',                       category: 'Linked List',                difficulty: 'Medium', url: 'https://leetcode.com/problems/lru-cache/' },
  { id: '44',  title: 'Merge K Sorted Lists',            category: 'Linked List',                difficulty: 'Hard',   url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
  { id: '45',  title: 'Reverse Nodes in k-Group',        category: 'Linked List',                difficulty: 'Hard',   url: 'https://leetcode.com/problems/reverse-nodes-in-k-group/' },

  // ── Trees ─────────────────────────────────────────────────
  { id: '46',  title: 'Invert Binary Tree',              category: 'Trees',                      difficulty: 'Easy',   url: 'https://leetcode.com/problems/invert-binary-tree/' },
  { id: '47',  title: 'Maximum Depth of Binary Tree',    category: 'Trees',                      difficulty: 'Easy',   url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
  { id: '48',  title: 'Diameter of Binary Tree',         category: 'Trees',                      difficulty: 'Easy',   url: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
  { id: '49',  title: 'Balanced Binary Tree',            category: 'Trees',                      difficulty: 'Easy',   url: 'https://leetcode.com/problems/balanced-binary-tree/' },
  { id: '50',  title: 'Same Tree',                       category: 'Trees',                      difficulty: 'Easy',   url: 'https://leetcode.com/problems/same-tree/' },
  { id: '51',  title: 'Subtree of Another Tree',         category: 'Trees',                      difficulty: 'Easy',   url: 'https://leetcode.com/problems/subtree-of-another-tree/' },
  { id: '52',  title: 'Lowest Common Ancestor of a BST', category: 'Trees',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/' },
  { id: '53',  title: 'Binary Tree Level Order Traversal',category: 'Trees',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
  { id: '54',  title: 'Binary Tree Right Side View',     category: 'Trees',                      difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-right-side-view/' },
  { id: '55',  title: 'Count Good Nodes in Binary Tree', category: 'Trees',                      difficulty: 'Medium', url: 'https://leetcode.com/problems/count-good-nodes-in-binary-tree/' },
  { id: '56',  title: 'Validate Binary Search Tree',     category: 'Trees',                      difficulty: 'Medium', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
  { id: '57',  title: 'Kth Smallest Element in a BST',  category: 'Trees',                       difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' },
  { id: '58',  title: 'Construct Binary Tree from Preorder and Inorder Traversal', category: 'Trees', difficulty: 'Medium', url: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/' },
  { id: '59',  title: 'Binary Tree Maximum Path Sum',    category: 'Trees',                      difficulty: 'Hard',   url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
  { id: '60',  title: 'Serialize and Deserialize Binary Tree', category: 'Trees',               difficulty: 'Hard',   url: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' },

  // ── Tries ─────────────────────────────────────────────────
  { id: '61',  title: 'Implement Trie Prefix Tree',      category: 'Tries',                      difficulty: 'Medium', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
  { id: '62',  title: 'Design Add and Search Words Data Structure', category: 'Tries',          difficulty: 'Medium', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' },
  { id: '63',  title: 'Word Search II',                  category: 'Tries',                      difficulty: 'Hard',   url: 'https://leetcode.com/problems/word-search-ii/' },

  // ── Heap / Priority Queue ────────────────────────────────
  { id: '64',  title: 'Kth Largest Element in a Stream', category: 'Heap / Priority Queue',      difficulty: 'Easy',   url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/' },
  { id: '65',  title: 'Last Stone Weight',               category: 'Heap / Priority Queue',      difficulty: 'Easy',   url: 'https://leetcode.com/problems/last-stone-weight/' },
  { id: '66',  title: 'K Closest Points to Origin',      category: 'Heap / Priority Queue',      difficulty: 'Medium', url: 'https://leetcode.com/problems/k-closest-points-to-origin/' },
  { id: '67',  title: 'Kth Largest Element in an Array', category: 'Heap / Priority Queue',      difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
  { id: '68',  title: 'Task Scheduler',                  category: 'Heap / Priority Queue',      difficulty: 'Medium', url: 'https://leetcode.com/problems/task-scheduler/' },
  { id: '69',  title: 'Design Twitter',                  category: 'Heap / Priority Queue',      difficulty: 'Medium', url: 'https://leetcode.com/problems/design-twitter/' },
  { id: '70',  title: 'Find Median from Data Stream',    category: 'Heap / Priority Queue',      difficulty: 'Hard',   url: 'https://leetcode.com/problems/find-median-from-data-stream/' },

  // ── Backtracking ──────────────────────────────────────────
  { id: '71',  title: 'Subsets',                         category: 'Backtracking',               difficulty: 'Medium', url: 'https://leetcode.com/problems/subsets/' },
  { id: '72',  title: 'Combination Sum',                 category: 'Backtracking',               difficulty: 'Medium', url: 'https://leetcode.com/problems/combination-sum/' },
  { id: '73',  title: 'Permutations',                    category: 'Backtracking',               difficulty: 'Medium', url: 'https://leetcode.com/problems/permutations/' },
  { id: '74',  title: 'Subsets II',                      category: 'Backtracking',               difficulty: 'Medium', url: 'https://leetcode.com/problems/subsets-ii/' },
  { id: '75',  title: 'Combination Sum II',              category: 'Backtracking',               difficulty: 'Medium', url: 'https://leetcode.com/problems/combination-sum-ii/' },
  { id: '76',  title: 'Word Search',                     category: 'Backtracking',               difficulty: 'Medium', url: 'https://leetcode.com/problems/word-search/' },
  { id: '77',  title: 'Palindrome Partitioning',         category: 'Backtracking',               difficulty: 'Medium', url: 'https://leetcode.com/problems/palindrome-partitioning/' },
  { id: '78',  title: 'Letter Combinations of a Phone Number', category: 'Backtracking',        difficulty: 'Medium', url: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/' },
  { id: '79',  title: 'N-Queens',                        category: 'Backtracking',               difficulty: 'Hard',   url: 'https://leetcode.com/problems/n-queens/' },

  // ── Graphs ────────────────────────────────────────────────
  { id: '80',  title: 'Number of Islands',               category: 'Graphs',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-islands/' },
  { id: '81',  title: 'Max Area of Island',              category: 'Graphs',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/max-area-of-island/' },
  { id: '82',  title: 'Clone Graph',                     category: 'Graphs',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/clone-graph/' },
  { id: '83',  title: 'Walls and Gates',                 category: 'Graphs',                     difficulty: 'Medium', url: 'https://neetcode.io/problems/islands-and-treasure' },
  { id: '84',  title: 'Rotting Oranges',                 category: 'Graphs',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/rotting-oranges/' },
  { id: '85',  title: 'Pacific Atlantic Water Flow',     category: 'Graphs',                      difficulty: 'Medium', url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/' },
  { id: '86',  title: 'Surrounded Regions',              category: 'Graphs',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/surrounded-regions/' },
  { id: '87',  title: 'Course Schedule',                 category: 'Graphs',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule/' },
  { id: '88',  title: 'Course Schedule II',              category: 'Graphs',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule-ii/' },
  { id: '89',  title: 'Graph Valid Tree',                category: 'Graphs',                      difficulty: 'Medium', url: 'https://neetcode.io/problems/valid-tree' },
  { id: '90',  title: 'Number of Connected Components in an Undirected Graph', category: 'Graphs', difficulty: 'Medium', url: 'https://neetcode.io/problems/count-connected-components' },
  { id: '91',  title: 'Redundant Connection',            category: 'Graphs',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/redundant-connection/' },
  { id: '92',  title: 'Word Ladder',                     category: 'Graphs',                     difficulty: 'Hard',   url: 'https://leetcode.com/problems/word-ladder/' },

  // ── Advanced Graphs ───────────────────────────────────────
  { id: '93',  title: 'Reconstruct Itinerary',           category: 'Advanced Graphs',            difficulty: 'Hard',   url: 'https://leetcode.com/problems/reconstruct-itinerary/' },
  { id: '94',  title: 'Min Cost to Connect All Points',  category: 'Advanced Graphs',            difficulty: 'Medium', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/' },
  { id: '95',  title: 'Network Delay Time',              category: 'Advanced Graphs',            difficulty: 'Medium', url: 'https://leetcode.com/problems/network-delay-time/' },
  { id: '96',  title: 'Swim in Rising Water',            category: 'Advanced Graphs',            difficulty: 'Hard',   url: 'https://leetcode.com/problems/swim-in-rising-water/' },
  { id: '97',  title: 'Alien Dictionary',                category: 'Advanced Graphs',            difficulty: 'Hard',   url: 'https://neetcode.io/problems/foreign-dictionary' },
  { id: '98',  title: 'Cheapest Flights Within K Stops', category: 'Advanced Graphs',            difficulty: 'Medium', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/' },

  // ── 1-D Dynamic Programming ───────────────────────────────
  { id: '99',  title: 'Climbing Stairs',                 category: '1-D Dynamic Programming',    difficulty: 'Easy',   url: 'https://leetcode.com/problems/climbing-stairs/' },
  { id: '100', title: 'Min Cost Climbing Stairs',        category: '1-D Dynamic Programming',    difficulty: 'Easy',   url: 'https://leetcode.com/problems/min-cost-climbing-stairs/' },
  { id: '101', title: 'House Robber',                    category: '1-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber/' },
  { id: '102', title: 'House Robber II',                 category: '1-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber-ii/' },
  { id: '103', title: 'Longest Palindromic Substring',   category: '1-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-palindromic-substring/' },
  { id: '104', title: 'Palindromic Substrings',          category: '1-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/palindromic-substrings/' },
  { id: '105', title: 'Decode Ways',                     category: '1-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/decode-ways/' },
  { id: '106', title: 'Coin Change',                     category: '1-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change/' },
  { id: '107', title: 'Maximum Product Subarray',        category: '1-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-product-subarray/' },
  { id: '108', title: 'Word Break',                      category: '1-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/word-break/' },
  { id: '109', title: 'Longest Increasing Subsequence',  category: '1-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
  { id: '110', title: 'Partition Equal Subset Sum',      category: '1-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/partition-equal-subset-sum/' },

  // ── 2-D Dynamic Programming ───────────────────────────────
  { id: '111', title: 'Unique Paths',                    category: '2-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/unique-paths/' },
  { id: '112', title: 'Longest Common Subsequence',      category: '2-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-common-subsequence/' },
  { id: '113', title: 'Best Time to Buy and Sell Stock with Cooldown', category: '2-D Dynamic Programming', difficulty: 'Medium', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/' },
  { id: '114', title: 'Coin Change II',                  category: '2-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change-ii/' },
  { id: '115', title: 'Target Sum',                      category: '2-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/target-sum/' },
  { id: '116', title: 'Interleaving String',             category: '2-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/interleaving-string/' },
  { id: '117', title: 'Longest Increasing Path in a Matrix', category: '2-D Dynamic Programming', difficulty: 'Hard', url: 'https://leetcode.com/problems/longest-increasing-path-in-a-matrix/' },
  { id: '118', title: 'Distinct Subsequences',           category: '2-D Dynamic Programming',    difficulty: 'Hard',   url: 'https://leetcode.com/problems/distinct-subsequences/' },
  { id: '119', title: 'Edit Distance',                   category: '2-D Dynamic Programming',    difficulty: 'Medium', url: 'https://leetcode.com/problems/edit-distance/' },
  { id: '120', title: 'Burst Balloons',                  category: '2-D Dynamic Programming',    difficulty: 'Hard',   url: 'https://leetcode.com/problems/burst-balloons/' },
  { id: '121', title: 'Regular Expression Matching',     category: '2-D Dynamic Programming',    difficulty: 'Hard',   url: 'https://leetcode.com/problems/regular-expression-matching/' },

  // ── Greedy ────────────────────────────────────────────────
  { id: '122', title: 'Maximum Subarray',                category: 'Greedy',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-subarray/' },
  { id: '123', title: 'Jump Game',                       category: 'Greedy',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game/' },
  { id: '124', title: 'Jump Game II',                    category: 'Greedy',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game-ii/' },
  { id: '125', title: 'Gas Station',                     category: 'Greedy',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/gas-station/' },
  { id: '126', title: 'Hand of Straights',               category: 'Greedy',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/hand-of-straights/' },
  { id: '127', title: 'Merge Triplets to Form Target Triplet', category: 'Greedy',              difficulty: 'Medium', url: 'https://leetcode.com/problems/merge-triplets-to-form-target-triplet/' },
  { id: '128', title: 'Partition Labels',                category: 'Greedy',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/partition-labels/' },
  { id: '129', title: 'Valid Parenthesis String',        category: 'Greedy',                     difficulty: 'Medium', url: 'https://leetcode.com/problems/valid-parenthesis-string/' },

  // ── Intervals ─────────────────────────────────────────────
  { id: '130', title: 'Insert Interval',                 category: 'Intervals',                  difficulty: 'Medium', url: 'https://leetcode.com/problems/insert-interval/' },
  { id: '131', title: 'Merge Intervals',                 category: 'Intervals',                  difficulty: 'Medium', url: 'https://leetcode.com/problems/merge-intervals/' },
  { id: '132', title: 'Non-overlapping Intervals',       category: 'Intervals',                  difficulty: 'Medium', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
  { id: '133', title: 'Meeting Rooms',                   category: 'Intervals',                  difficulty: 'Easy',   url: 'https://neetcode.io/problems/meeting-schedule' },
  { id: '134', title: 'Meeting Rooms II',                category: 'Intervals',                  difficulty: 'Medium', url: 'https://neetcode.io/problems/meeting-schedule-ii' },
  { id: '135', title: 'Minimum Interval to Include Each Query', category: 'Intervals',          difficulty: 'Hard',   url: 'https://leetcode.com/problems/minimum-interval-to-include-each-query/' },

  // ── Math & Geometry ───────────────────────────────────────
  { id: '136', title: 'Rotate Image',                    category: 'Math & Geometry',            difficulty: 'Medium', url: 'https://leetcode.com/problems/rotate-image/' },
  { id: '137', title: 'Spiral Matrix',                   category: 'Math & Geometry',            difficulty: 'Medium', url: 'https://leetcode.com/problems/spiral-matrix/' },
  { id: '138', title: 'Set Matrix Zeroes',               category: 'Math & Geometry',            difficulty: 'Medium', url: 'https://leetcode.com/problems/set-matrix-zeroes/' },
  { id: '139', title: 'Happy Number',                    category: 'Math & Geometry',            difficulty: 'Easy',   url: 'https://leetcode.com/problems/happy-number/' },
  { id: '140', title: 'Plus One',                        category: 'Math & Geometry',            difficulty: 'Easy',   url: 'https://leetcode.com/problems/plus-one/' },
  { id: '141', title: 'Pow(x, n)',                       category: 'Math & Geometry',            difficulty: 'Medium', url: 'https://leetcode.com/problems/powx-n/' },
  { id: '142', title: 'Multiply Strings',                category: 'Math & Geometry',            difficulty: 'Medium', url: 'https://leetcode.com/problems/multiply-strings/' },
  { id: '143', title: 'Detect Squares',                  category: 'Math & Geometry',            difficulty: 'Medium', url: 'https://leetcode.com/problems/detect-squares/' },

  // ── Bit Manipulation ──────────────────────────────────────
  { id: '144', title: 'Single Number',                   category: 'Bit Manipulation',           difficulty: 'Easy',   url: 'https://leetcode.com/problems/single-number/' },
  { id: '145', title: 'Number of 1 Bits',               category: 'Bit Manipulation',            difficulty: 'Easy',   url: 'https://leetcode.com/problems/number-of-1-bits/' },
  { id: '146', title: 'Counting Bits',                   category: 'Bit Manipulation',           difficulty: 'Easy',   url: 'https://leetcode.com/problems/counting-bits/' },
  { id: '147', title: 'Reverse Bits',                    category: 'Bit Manipulation',           difficulty: 'Easy',   url: 'https://leetcode.com/problems/reverse-bits/' },
  { id: '148', title: 'Missing Number',                  category: 'Bit Manipulation',           difficulty: 'Easy',   url: 'https://leetcode.com/problems/missing-number/' },
  { id: '149', title: 'Sum of Two Integers',             category: 'Bit Manipulation',           difficulty: 'Medium', url: 'https://leetcode.com/problems/sum-of-two-integers/' },
  { id: '150', title: 'Reverse Integer',                 category: 'Bit Manipulation',           difficulty: 'Medium', url: 'https://leetcode.com/problems/reverse-integer/' },
]

// All unique categories in the dataset
export const CATEGORIES: string[] = [...new Set(PROBLEMS.map(p => p.category))]

// All difficulty levels
export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'] as const
