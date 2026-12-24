import { PrismaClient, Difficulty } from "@prisma/client";

const prisma = new PrismaClient();

// Compatible with the Level, Problem and TestCase models from the previous schema.
const levelTitles = [
  "Programming Fundamentals",
  "Patterns and Loops",
  "Number Theory Basics",
  "Arrays Fundamentals",
  "Strings Fundamentals",
  "Linear and Binary Search",
  "Sorting Algorithms",
  "Hash Maps and Sets",
  "Two Pointers",
  "Sliding Window",
  "Recursion Fundamentals",
  "Linked Lists",
  "Stacks",
  "Queues and Deques",
  "Binary Search on Answer",
  "Binary Trees",
  "Binary Search Trees",
  "Heaps and Priority Queues",
  "Greedy Algorithms",
  "Backtracking",
  "Graph Fundamentals",
  "BFS and DFS",
  "Shortest Path Algorithms",
  "Disjoint Set Union",
  "Topological Sorting",
  "Dynamic Programming Basics",
  "Two-Dimensional DP",
  "Tries",
  "Bit Manipulation",
  "Advanced Array Techniques",
  "Segment Trees",
  "Fenwick Trees",
  "String Matching Algorithms",
  "Advanced Graph Algorithms",
  "Monotonic Stacks and Queues",
  "Advanced Dynamic Programming",
  "Tree DP",
  "Computational Geometry",
  "Advanced Number Theory",
  "Mixed Expert Challenges"
] as const;

// Level 1: 50 complete beginner exercises. Other levels contain metadata only.
// Each solution reads stdin and writes stdout. Test cases are not sent to clients.
const questions = [
  {
    "title": "Sum of Two Integers",
    "slug": "sum-of-two-integers",
    "levelNumber": 1,
    "position": 1,
    "difficulty": "EASY",
    "description": "Print a + b.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "12 8",
        "output": "20"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print a + b."
    ],
    "intuition": "Print a + b.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(a+b)\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << a+b << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "12 8\n",
        "expectedOutput": "20",
        "hidden": false
      },
      {
        "input": "-5 3\n",
        "expectedOutput": "-2",
        "hidden": true
      },
      {
        "input": "0 0\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Difference of Two Integers",
    "slug": "difference-of-two-integers",
    "levelNumber": 1,
    "position": 2,
    "difficulty": "EASY",
    "description": "Subtract b from a.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "9 4",
        "output": "5"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Subtract b from a."
    ],
    "intuition": "Subtract b from a.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(a-b)\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << a-b << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "9 4\n",
        "expectedOutput": "5",
        "hidden": false
      },
      {
        "input": "2 7\n",
        "expectedOutput": "-5",
        "hidden": true
      },
      {
        "input": "0 0\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Product of Two Integers",
    "slug": "product-of-two-integers",
    "levelNumber": 1,
    "position": 3,
    "difficulty": "EASY",
    "description": "Print a multiplied by b.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3 4",
        "output": "12"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print a multiplied by b."
    ],
    "intuition": "Print a multiplied by b.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(a*b)\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << a*b << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3 4\n",
        "expectedOutput": "12",
        "hidden": false
      },
      {
        "input": "-3 2\n",
        "expectedOutput": "-6",
        "hidden": true
      },
      {
        "input": "0 9\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Larger Integer",
    "slug": "larger-integer",
    "levelNumber": 1,
    "position": 4,
    "difficulty": "EASY",
    "description": "Print the larger of a and b.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "4 8",
        "output": "8"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the larger of a and b."
    ],
    "intuition": "Print the larger of a and b.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(max(a,b))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << max(a,b) << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4 8\n",
        "expectedOutput": "8",
        "hidden": false
      },
      {
        "input": "-2 -7\n",
        "expectedOutput": "-2",
        "hidden": true
      },
      {
        "input": "5 5\n",
        "expectedOutput": "5",
        "hidden": true
      }
    ]
  },
  {
    "title": "Smaller Integer",
    "slug": "smaller-integer",
    "levelNumber": 1,
    "position": 5,
    "difficulty": "EASY",
    "description": "Print the smaller of a and b.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "4 8",
        "output": "4"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the smaller of a and b."
    ],
    "intuition": "Print the smaller of a and b.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(min(a,b))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << min(a,b) << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4 8\n",
        "expectedOutput": "4",
        "hidden": false
      },
      {
        "input": "-2 -7\n",
        "expectedOutput": "-7",
        "hidden": true
      },
      {
        "input": "5 5\n",
        "expectedOutput": "5",
        "hidden": true
      }
    ]
  },
  {
    "title": "Absolute Difference",
    "slug": "absolute-difference",
    "levelNumber": 1,
    "position": 6,
    "difficulty": "EASY",
    "description": "Print the absolute value of a minus b.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "4 9",
        "output": "5"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the absolute value of a minus b."
    ],
    "intuition": "Print the absolute value of a minus b.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(abs(a-b))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << abs(a-b) << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4 9\n",
        "expectedOutput": "5",
        "hidden": false
      },
      {
        "input": "-2 3\n",
        "expectedOutput": "5",
        "hidden": true
      },
      {
        "input": "0 0\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Rectangle Perimeter",
    "slug": "rectangle-perimeter",
    "levelNumber": 1,
    "position": 7,
    "difficulty": "EASY",
    "description": "Given side lengths a and b, print the perimeter of a rectangle. Both sides are nonnegative.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3 5",
        "output": "16"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Given side lengths a and b, print the perimeter of a rectangle. Both sides are nonnegative."
    ],
    "intuition": "Given side lengths a and b, print the perimeter of a rectangle. Both sides are nonnegative.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(2*(a+b))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << 2*(a+b) << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3 5\n",
        "expectedOutput": "16",
        "hidden": false
      },
      {
        "input": "0 4\n",
        "expectedOutput": "8",
        "hidden": true
      },
      {
        "input": "8 8\n",
        "expectedOutput": "32",
        "hidden": true
      }
    ]
  },
  {
    "title": "Rectangle Area",
    "slug": "rectangle-area",
    "levelNumber": 1,
    "position": 8,
    "difficulty": "EASY",
    "description": "Given nonnegative side lengths a and b, print the rectangle area.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3 5",
        "output": "15"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Given nonnegative side lengths a and b, print the rectangle area."
    ],
    "intuition": "Given nonnegative side lengths a and b, print the rectangle area.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(a*b)\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << a*b << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3 5\n",
        "expectedOutput": "15",
        "hidden": false
      },
      {
        "input": "0 4\n",
        "expectedOutput": "0",
        "hidden": true
      },
      {
        "input": "8 8\n",
        "expectedOutput": "64",
        "hidden": true
      }
    ]
  },
  {
    "title": "Sum of Squares",
    "slug": "sum-of-squares",
    "levelNumber": 1,
    "position": 9,
    "difficulty": "EASY",
    "description": "Print a squared plus b squared.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3 4",
        "output": "25"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print a squared plus b squared."
    ],
    "intuition": "Print a squared plus b squared.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(a*a+b*b)\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << a*a+b*b << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3 4\n",
        "expectedOutput": "25",
        "hidden": false
      },
      {
        "input": "-2 5\n",
        "expectedOutput": "29",
        "hidden": true
      },
      {
        "input": "0 0\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Maximum of Squares",
    "slug": "maximum-of-squares",
    "levelNumber": 1,
    "position": 10,
    "difficulty": "EASY",
    "description": "Print the larger of a squared and b squared.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "-5 3",
        "output": "25"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the larger of a squared and b squared."
    ],
    "intuition": "Print the larger of a squared and b squared.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(max(a*a,b*b))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << max(a*a,b*b) << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "-5 3\n",
        "expectedOutput": "25",
        "hidden": false
      },
      {
        "input": "4 4\n",
        "expectedOutput": "16",
        "hidden": true
      },
      {
        "input": "0 0\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Even or Odd",
    "slug": "even-or-odd",
    "levelNumber": 1,
    "position": 11,
    "difficulty": "EASY",
    "description": "Print Even if n is even, otherwise Odd.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "7",
        "output": "Odd"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Conditionals"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print Even if n is even, otherwise Odd."
    ],
    "intuition": "Print Even if n is even, otherwise Odd.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint('Even' if n%2==0 else 'Odd')\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    cout << (n%2==0 ? \"Even\" : \"Odd\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "7\n",
        "expectedOutput": "Odd",
        "hidden": false
      },
      {
        "input": "0\n",
        "expectedOutput": "Even",
        "hidden": true
      },
      {
        "input": "-4\n",
        "expectedOutput": "Even",
        "hidden": true
      }
    ]
  },
  {
    "title": "Sign of Integer",
    "slug": "sign-of-integer",
    "levelNumber": 1,
    "position": 12,
    "difficulty": "EASY",
    "description": "Print Positive, Negative or Zero according to n.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "5",
        "output": "Positive"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Conditionals"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print Positive, Negative or Zero according to n."
    ],
    "intuition": "Print Positive, Negative or Zero according to n.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint('Positive' if n>0 else 'Negative' if n<0 else 'Zero')\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    cout << (n>0 ? \"Positive\" : n<0 ? \"Negative\" : \"Zero\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5\n",
        "expectedOutput": "Positive",
        "hidden": false
      },
      {
        "input": "-1\n",
        "expectedOutput": "Negative",
        "hidden": true
      },
      {
        "input": "0\n",
        "expectedOutput": "Zero",
        "hidden": true
      }
    ]
  },
  {
    "title": "Square of Integer",
    "slug": "square-of-integer",
    "levelNumber": 1,
    "position": 13,
    "difficulty": "EASY",
    "description": "Print n squared.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "5",
        "output": "25"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print n squared."
    ],
    "intuition": "Print n squared.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint(n*n)\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    cout << n*n;\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5\n",
        "expectedOutput": "25",
        "hidden": false
      },
      {
        "input": "-3\n",
        "expectedOutput": "9",
        "hidden": true
      },
      {
        "input": "0\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Cube of Integer",
    "slug": "cube-of-integer",
    "levelNumber": 1,
    "position": 14,
    "difficulty": "EASY",
    "description": "Print n cubed.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3",
        "output": "27"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print n cubed."
    ],
    "intuition": "Print n cubed.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint(n*n*n)\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    cout << n*n*n;\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n",
        "expectedOutput": "27",
        "hidden": false
      },
      {
        "input": "-2\n",
        "expectedOutput": "-8",
        "hidden": true
      },
      {
        "input": "0\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Absolute Value",
    "slug": "absolute-value",
    "levelNumber": 1,
    "position": 15,
    "difficulty": "EASY",
    "description": "Print the absolute value of n.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "-8",
        "output": "8"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Conditionals"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the absolute value of n."
    ],
    "intuition": "Print the absolute value of n.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint(abs(n))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    cout << abs(n);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "-8\n",
        "expectedOutput": "8",
        "hidden": false
      },
      {
        "input": "4\n",
        "expectedOutput": "4",
        "hidden": true
      },
      {
        "input": "0\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Divisible by Three",
    "slug": "divisible-by-three",
    "levelNumber": 1,
    "position": 16,
    "difficulty": "EASY",
    "description": "Print Yes if n is divisible by 3, otherwise No.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "9",
        "output": "Yes"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Conditionals"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print Yes if n is divisible by 3, otherwise No."
    ],
    "intuition": "Print Yes if n is divisible by 3, otherwise No.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint('Yes' if n%3==0 else 'No')\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    cout << (n%3==0 ? \"Yes\" : \"No\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "9\n",
        "expectedOutput": "Yes",
        "hidden": false
      },
      {
        "input": "8\n",
        "expectedOutput": "No",
        "hidden": true
      },
      {
        "input": "0\n",
        "expectedOutput": "Yes",
        "hidden": true
      }
    ]
  },
  {
    "title": "Divisible by Five",
    "slug": "divisible-by-five",
    "levelNumber": 1,
    "position": 17,
    "difficulty": "EASY",
    "description": "Print Yes if n is divisible by 5, otherwise No.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "10",
        "output": "Yes"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Conditionals"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print Yes if n is divisible by 5, otherwise No."
    ],
    "intuition": "Print Yes if n is divisible by 5, otherwise No.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint('Yes' if n%5==0 else 'No')\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    cout << (n%5==0 ? \"Yes\" : \"No\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "10\n",
        "expectedOutput": "Yes",
        "hidden": false
      },
      {
        "input": "7\n",
        "expectedOutput": "No",
        "hidden": true
      },
      {
        "input": "-5\n",
        "expectedOutput": "Yes",
        "hidden": true
      }
    ]
  },
  {
    "title": "Divisible by Six",
    "slug": "divisible-by-six",
    "levelNumber": 1,
    "position": 18,
    "difficulty": "EASY",
    "description": "Print Yes if n is divisible by 6, otherwise No.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "12",
        "output": "Yes"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Conditionals"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print Yes if n is divisible by 6, otherwise No."
    ],
    "intuition": "Print Yes if n is divisible by 6, otherwise No.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint('Yes' if n%6==0 else 'No')\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    cout << (n%6==0 ? \"Yes\" : \"No\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "12\n",
        "expectedOutput": "Yes",
        "hidden": false
      },
      {
        "input": "9\n",
        "expectedOutput": "No",
        "hidden": true
      },
      {
        "input": "0\n",
        "expectedOutput": "Yes",
        "hidden": true
      }
    ]
  },
  {
    "title": "Sum of Digits",
    "slug": "sum-of-digits",
    "levelNumber": 1,
    "position": 19,
    "difficulty": "EASY",
    "description": "Print the sum of the decimal digits of the absolute value of n.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "123",
        "output": "6"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Loops"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the sum of the decimal digits of the absolute value of n."
    ],
    "intuition": "Print the sum of the decimal digits of the absolute value of n.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(log(|n|+2))",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint(sum(map(int,str(abs(n)))))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    n=abs(n); long long s=0;\n    while(n>0){s+=n%10; n/=10;}\n    cout << s;\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "123\n",
        "expectedOutput": "6",
        "hidden": false
      },
      {
        "input": "-49\n",
        "expectedOutput": "13",
        "hidden": true
      },
      {
        "input": "0\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Count Digits",
    "slug": "count-digits",
    "levelNumber": 1,
    "position": 20,
    "difficulty": "EASY",
    "description": "Print the number of decimal digits in the absolute value of n. Zero has one digit.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "123",
        "output": "3"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Loops"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the number of decimal digits in the absolute value of n. Zero has one digit."
    ],
    "intuition": "Print the number of decimal digits in the absolute value of n. Zero has one digit.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(log(|n|+2))",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint(len(str(abs(n))))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    cout << to_string(abs(n)).size();\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "123\n",
        "expectedOutput": "3",
        "hidden": false
      },
      {
        "input": "-9\n",
        "expectedOutput": "1",
        "hidden": true
      },
      {
        "input": "0\n",
        "expectedOutput": "1",
        "hidden": true
      }
    ]
  },
  {
    "title": "Reverse Digits",
    "slug": "reverse-digits",
    "levelNumber": 1,
    "position": 21,
    "difficulty": "EASY",
    "description": "Reverse the decimal digits of the absolute value of n, discarding leading zeros. Print the nonnegative result.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "120",
        "output": "21"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Loops"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Reverse the decimal digits of the absolute value of n, discarding leading zeros. Print the nonnegative result."
    ],
    "intuition": "Reverse the decimal digits of the absolute value of n, discarding leading zeros. Print the nonnegative result.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(log(|n|+2))",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint(int(str(abs(n))[::-1]))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    n=abs(n); long long r=0;\n    while(n>0){r=r*10+n%10; n/=10;}\n    cout << r;\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "120\n",
        "expectedOutput": "21",
        "hidden": false
      },
      {
        "input": "-456\n",
        "expectedOutput": "654",
        "hidden": true
      },
      {
        "input": "0\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Factorial",
    "slug": "factorial",
    "levelNumber": 1,
    "position": 22,
    "difficulty": "EASY",
    "description": "For 0 <= n <= 12, print n factorial.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "0 <= n <= 12.",
    "examples": [
      {
        "input": "5",
        "output": "120"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Loops"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: For 0 <= n <= 12, print n factorial."
    ],
    "intuition": "For 0 <= n <= 12, print n factorial.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nimport math\nprint(math.factorial(n))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    long long f=1;\n    for(int i=2;i<=n;i++) f*=i;\n    cout << f;\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5\n",
        "expectedOutput": "120",
        "hidden": false
      },
      {
        "input": "0\n",
        "expectedOutput": "1",
        "hidden": true
      },
      {
        "input": "3\n",
        "expectedOutput": "6",
        "hidden": true
      }
    ]
  },
  {
    "title": "Sum First N",
    "slug": "sum-first-n",
    "levelNumber": 1,
    "position": 23,
    "difficulty": "EASY",
    "description": "For 0 <= n <= 1000, print the sum of integers from 1 through n.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "5",
        "output": "15"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: For 0 <= n <= 1000, print the sum of integers from 1 through n."
    ],
    "intuition": "For 0 <= n <= 1000, print the sum of integers from 1 through n.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint(n*(n+1)//2)\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    cout << n*(n+1)/2;\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5\n",
        "expectedOutput": "15",
        "hidden": false
      },
      {
        "input": "0\n",
        "expectedOutput": "0",
        "hidden": true
      },
      {
        "input": "10\n",
        "expectedOutput": "55",
        "hidden": true
      }
    ]
  },
  {
    "title": "Sum First N Odds",
    "slug": "sum-first-n-odds",
    "levelNumber": 1,
    "position": 24,
    "difficulty": "EASY",
    "description": "For 0 <= n <= 1000, print the sum of the first n positive odd integers.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3",
        "output": "9"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: For 0 <= n <= 1000, print the sum of the first n positive odd integers."
    ],
    "intuition": "For 0 <= n <= 1000, print the sum of the first n positive odd integers.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nprint(n*n)\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    cout << n*n;\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n",
        "expectedOutput": "9",
        "hidden": false
      },
      {
        "input": "0\n",
        "expectedOutput": "0",
        "hidden": true
      },
      {
        "input": "5\n",
        "expectedOutput": "25",
        "hidden": true
      }
    ]
  },
  {
    "title": "Is Prime",
    "slug": "is-prime",
    "levelNumber": 1,
    "position": 25,
    "difficulty": "EASY",
    "description": "For 0 <= n <= 1000, print Prime if n is prime, otherwise Not Prime.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "7",
        "output": "Prime"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Loops"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: For 0 <= n <= 1000, print Prime if n is prime, otherwise Not Prime."
    ],
    "intuition": "For 0 <= n <= 1000, print Prime if n is prime, otherwise Not Prime.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(sqrt(n))",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\np = n >= 2\nfor i in range(2,int(n**0.5)+1):\n    if n%i==0: p=False\nprint('Prime' if p else 'Not Prime')\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    bool p=n>=2;\n    for(long long i=2;i*i<=n;i++) if(n%i==0) p=false;\n    cout << (p ? \"Prime\" : \"Not Prime\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "7\n",
        "expectedOutput": "Prime",
        "hidden": false
      },
      {
        "input": "1\n",
        "expectedOutput": "Not Prime",
        "hidden": true
      },
      {
        "input": "9\n",
        "expectedOutput": "Not Prime",
        "hidden": true
      }
    ]
  },
  {
    "title": "Is Perfect Square",
    "slug": "is-perfect-square",
    "levelNumber": 1,
    "position": 26,
    "difficulty": "EASY",
    "description": "For 0 <= n <= 1000, print Yes if n is a perfect square, otherwise No.\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "16",
        "output": "Yes"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Conditionals"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: For 0 <= n <= 1000, print Yes if n is a perfect square, otherwise No."
    ],
    "intuition": "For 0 <= n <= 1000, print Yes if n is a perfect square, otherwise No.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\nr = int(n**0.5)\nprint('Yes' if r*r==n else 'No')\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    long long r=sqrt(n);\n    cout << (r*r==n ? \"Yes\" : \"No\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "16\n",
        "expectedOutput": "Yes",
        "hidden": false
      },
      {
        "input": "15\n",
        "expectedOutput": "No",
        "hidden": true
      },
      {
        "input": "0\n",
        "expectedOutput": "Yes",
        "hidden": true
      }
    ]
  },
  {
    "title": "Fibonacci Number",
    "slug": "fibonacci-number",
    "levelNumber": 1,
    "position": 27,
    "difficulty": "EASY",
    "description": "For 0 <= n <= 30, print F(n), where F(0)=0, F(1)=1 and F(k)=F(k-1)+F(k-2).\nInput: One integer n.\nOutput: Print the result.",
    "constraints": "0 <= n <= 30.",
    "examples": [
      {
        "input": "6",
        "output": "8"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Loops"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: For 0 <= n <= 30, print F(n), where F(0)=0, F(1)=1 and F(k)=F(k-1)+F(k-2)."
    ],
    "intuition": "For 0 <= n <= 30, print F(n), where F(0)=0, F(1)=1 and F(k)=F(k-1)+F(k-2).",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n = int(input())\na,b=0,1\nfor _ in range(n): a,b=b,a+b\nprint(a)\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n; cin >> n;\n    long long a=0,b=1;\n    for(int i=0;i<n;i++){long long t=a+b; a=b; b=t;}\n    cout << a;\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "6\n",
        "expectedOutput": "8",
        "hidden": false
      },
      {
        "input": "0\n",
        "expectedOutput": "0",
        "hidden": true
      },
      {
        "input": "1\n",
        "expectedOutput": "1",
        "hidden": true
      }
    ]
  },
  {
    "title": "Greatest Common Divisor",
    "slug": "greatest-common-divisor",
    "levelNumber": 1,
    "position": 28,
    "difficulty": "EASY",
    "description": "Print the nonnegative greatest common divisor of a and b. Define gcd(0,0)=0.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "12 18",
        "output": "6"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the nonnegative greatest common divisor of a and b. Define gcd(0,0)=0."
    ],
    "intuition": "Print the nonnegative greatest common divisor of a and b. Define gcd(0,0)=0.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(log(max(|a|,|b|)+1))",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(__import__('math').gcd(a,b))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << gcd(a,b) << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "12 18\n",
        "expectedOutput": "6",
        "hidden": false
      },
      {
        "input": "0 7\n",
        "expectedOutput": "7",
        "hidden": true
      },
      {
        "input": "-8 12\n",
        "expectedOutput": "4",
        "hidden": true
      }
    ]
  },
  {
    "title": "Least Common Multiple",
    "slug": "least-common-multiple",
    "levelNumber": 1,
    "position": 29,
    "difficulty": "EASY",
    "description": "Print the nonnegative least common multiple of a and b, or 0 if either is 0.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "4 6",
        "output": "12"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the nonnegative least common multiple of a and b, or 0 if either is 0."
    ],
    "intuition": "Print the nonnegative least common multiple of a and b, or 0 if either is 0.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(log(max(|a|,|b|)+1))",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(__import__('math').lcm(a,b))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << lcm(a,b) << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4 6\n",
        "expectedOutput": "12",
        "hidden": false
      },
      {
        "input": "0 5\n",
        "expectedOutput": "0",
        "hidden": true
      },
      {
        "input": "-3 5\n",
        "expectedOutput": "15",
        "hidden": true
      }
    ]
  },
  {
    "title": "Average Floor",
    "slug": "average-floor",
    "levelNumber": 1,
    "position": 30,
    "difficulty": "EASY",
    "description": "Print floor((a+b)/2), rounding toward negative infinity.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3 4",
        "output": "3"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print floor((a+b)/2), rounding toward negative infinity."
    ],
    "intuition": "Print floor((a+b)/2), rounding toward negative infinity.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint((a+b)//2)\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long a,b; cin >> a >> b;\n    cout << (a+b)/2 - ((a+b)<0 && (a+b)%2!=0) << '\\n';\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3 4\n",
        "expectedOutput": "3",
        "hidden": false
      },
      {
        "input": "-3 0\n",
        "expectedOutput": "-2",
        "hidden": true
      },
      {
        "input": "6 2\n",
        "expectedOutput": "4",
        "hidden": true
      }
    ]
  },
  {
    "title": "Integer Power",
    "slug": "integer-power",
    "levelNumber": 1,
    "position": 31,
    "difficulty": "EASY",
    "description": "Print a raised to b. Here 0 <= b <= 5; define 0^0 as 1.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "-1000 <= a <= 1000; 0 <= b <= 5.",
    "examples": [
      {
        "input": "2 5",
        "output": "32"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print a raised to b. Here 0 <= b <= 5; define 0^0 as 1."
    ],
    "intuition": "Print a raised to b. Here 0 <= b <= 5; define 0^0 as 1.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(b) (C++); O(log(b+1)) (Python)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint(a**b)\n",
    "cppSolution": "#include <iostream>\nusing namespace std;\nint main(){long long a,b,r=1; cin>>a>>b; for(int i=0;i<b;i++) r*=a; cout<<r<<'\\n';}\n",
    "testCases": [
      {
        "input": "2 5\n",
        "expectedOutput": "32",
        "hidden": false
      },
      {
        "input": "-2 3\n",
        "expectedOutput": "-8",
        "hidden": true
      },
      {
        "input": "0 0\n",
        "expectedOutput": "1",
        "hidden": true
      }
    ]
  },
  {
    "title": "Same Parity",
    "slug": "same-parity",
    "levelNumber": 1,
    "position": 32,
    "difficulty": "EASY",
    "description": "Print Yes if a and b are both even or both odd, otherwise No.\nInput: Two integers a and b on one line.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "2 4",
        "output": "Yes"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arithmetic"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print Yes if a and b are both even or both odd, otherwise No."
    ],
    "intuition": "Print Yes if a and b are both even or both odd, otherwise No.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "a, b = map(int, input().split())\nprint('Yes' if (a-b)%2==0 else 'No')\n",
    "cppSolution": "#include <iostream>\nusing namespace std;\nint main(){long long a,b; cin>>a>>b; cout<<((a-b)%2==0 ? \"Yes\" : \"No\")<<\"\\n\";}\n",
    "testCases": [
      {
        "input": "2 4\n",
        "expectedOutput": "Yes",
        "hidden": false
      },
      {
        "input": "3 4\n",
        "expectedOutput": "No",
        "hidden": true
      },
      {
        "input": "-3 5\n",
        "expectedOutput": "Yes",
        "hidden": true
      }
    ]
  },
  {
    "title": "Array Sum",
    "slug": "array-sum",
    "levelNumber": 1,
    "position": 33,
    "difficulty": "EASY",
    "description": "Print the sum of all elements.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "6"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the sum of all elements."
    ],
    "intuition": "Print the sum of all elements.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(sum(a))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    cout << accumulate(a.begin(),a.end(),0LL);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "6",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "2",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "7",
        "hidden": true
      }
    ]
  },
  {
    "title": "Array Maximum",
    "slug": "array-maximum",
    "levelNumber": 1,
    "position": 34,
    "difficulty": "EASY",
    "description": "Print the largest element.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "3"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the largest element."
    ],
    "intuition": "Print the largest element.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(max(a))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    cout << *max_element(a.begin(),a.end());\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "3",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "5",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "7",
        "hidden": true
      }
    ]
  },
  {
    "title": "Array Minimum",
    "slug": "array-minimum",
    "levelNumber": 1,
    "position": 35,
    "difficulty": "EASY",
    "description": "Print the smallest element.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "1"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the smallest element."
    ],
    "intuition": "Print the smallest element.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(min(a))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    cout << *min_element(a.begin(),a.end());\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "1",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "-3",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "7",
        "hidden": true
      }
    ]
  },
  {
    "title": "Count Even Elements",
    "slug": "count-even-elements",
    "levelNumber": 1,
    "position": 36,
    "difficulty": "EASY",
    "description": "Print the number of even elements.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "1"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the number of even elements."
    ],
    "intuition": "Print the number of even elements.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(sum(x%2==0 for x in a))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    cout << count_if(a.begin(),a.end(),[](long long x){return x%2==0;});\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "1",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "1",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Count Positive Elements",
    "slug": "count-positive-elements",
    "levelNumber": 1,
    "position": 37,
    "difficulty": "EASY",
    "description": "Print the number of strictly positive elements.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "3"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the number of strictly positive elements."
    ],
    "intuition": "Print the number of strictly positive elements.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(sum(x>0 for x in a))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    cout << count_if(a.begin(),a.end(),[](long long x){return x>0;});\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "3",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "1",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "1",
        "hidden": true
      }
    ]
  },
  {
    "title": "Count Negative Elements",
    "slug": "count-negative-elements",
    "levelNumber": 1,
    "position": 38,
    "difficulty": "EASY",
    "description": "Print the number of strictly negative elements.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "0"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the number of strictly negative elements."
    ],
    "intuition": "Print the number of strictly negative elements.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(sum(x<0 for x in a))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    cout << count_if(a.begin(),a.end(),[](long long x){return x<0;});\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "0",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "1",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Count Zero Elements",
    "slug": "count-zero-elements",
    "levelNumber": 1,
    "position": 39,
    "difficulty": "EASY",
    "description": "Print the number of zero elements.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "0"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the number of zero elements."
    ],
    "intuition": "Print the number of zero elements.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(a.count(0))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    cout << count(a.begin(),a.end(),0);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "0",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "1",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Reverse Array",
    "slug": "reverse-array",
    "levelNumber": 1,
    "position": 40,
    "difficulty": "EASY",
    "description": "Print the elements in reverse order, separated by spaces.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "3 2 1"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the elements in reverse order, separated by spaces."
    ],
    "intuition": "Print the elements in reverse order, separated by spaces.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(*a[::-1])\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    reverse(a.begin(),a.end()); for(int i=0;i<n;i++) cout << (i?\" \":\"\") << a[i];\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "3 2 1",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "5 0 -3",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "7",
        "hidden": true
      }
    ]
  },
  {
    "title": "Sort Array Ascending",
    "slug": "sort-array-ascending",
    "levelNumber": 1,
    "position": 41,
    "difficulty": "EASY",
    "description": "Print the elements in ascending order, separated by spaces.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "1 2 3"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the elements in ascending order, separated by spaces."
    ],
    "intuition": "Print the elements in ascending order, separated by spaces.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(*sorted(a))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    sort(a.begin(),a.end()); for(int i=0;i<n;i++) cout << (i?\" \":\"\") << a[i];\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "1 2 3",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "-3 0 5",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "7",
        "hidden": true
      }
    ]
  },
  {
    "title": "Sort Array Descending",
    "slug": "sort-array-descending",
    "levelNumber": 1,
    "position": 42,
    "difficulty": "EASY",
    "description": "Print the elements in descending order, separated by spaces.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "3 2 1"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the elements in descending order, separated by spaces."
    ],
    "intuition": "Print the elements in descending order, separated by spaces.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(*sorted(a,reverse=True))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    sort(a.rbegin(),a.rend()); for(int i=0;i<n;i++) cout << (i?\" \":\"\") << a[i];\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "3 2 1",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "5 0 -3",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "7",
        "hidden": true
      }
    ]
  },
  {
    "title": "Array Range",
    "slug": "array-range",
    "levelNumber": 1,
    "position": 43,
    "difficulty": "EASY",
    "description": "Print the difference between the maximum and minimum elements.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "2"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the difference between the maximum and minimum elements."
    ],
    "intuition": "Print the difference between the maximum and minimum elements.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(max(a)-min(a))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    cout << *max_element(a.begin(),a.end())-*min_element(a.begin(),a.end());\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "2",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "8",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Array Product",
    "slug": "array-product",
    "levelNumber": 1,
    "position": 44,
    "difficulty": "EASY",
    "description": "Print the product of all elements. Here n <= 5 and each element has absolute value at most 10.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "1 <= n <= 5; -10 <= a[i] <= 10.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "6"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the product of all elements. Here n <= 5 and each element has absolute value at most 10."
    ],
    "intuition": "Print the product of all elements. Here n <= 5 and each element has absolute value at most 10.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nimport math\nprint(math.prod(a))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    long long p=1; for(auto x:a) p*=x; cout << p;\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "6",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "0",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "7",
        "hidden": true
      }
    ]
  },
  {
    "title": "Sum of Squares in Array",
    "slug": "sum-of-squares-in-array",
    "levelNumber": 1,
    "position": 45,
    "difficulty": "EASY",
    "description": "Print the sum of the squares of all elements.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "14"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the sum of the squares of all elements."
    ],
    "intuition": "Print the sum of the squares of all elements.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(sum(x*x for x in a))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    long long s=0; for(auto x:a) s+=x*x; cout << s;\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "14",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "34",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "49",
        "hidden": true
      }
    ]
  },
  {
    "title": "First Maximum Index",
    "slug": "first-maximum-index",
    "levelNumber": 1,
    "position": 46,
    "difficulty": "EASY",
    "description": "Print the zero-based index of the first occurrence of the maximum element.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "2"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the zero-based index of the first occurrence of the maximum element."
    ],
    "intuition": "Print the zero-based index of the first occurrence of the maximum element.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(a.index(max(a)))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    cout << (max_element(a.begin(),a.end())-a.begin());\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n",
        "expectedOutput": "2",
        "hidden": false
      },
      {
        "input": "3\n-3 0 5\n",
        "expectedOutput": "2",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Adjacent Equal Pairs",
    "slug": "adjacent-equal-pairs",
    "levelNumber": 1,
    "position": 47,
    "difficulty": "EASY",
    "description": "Print the number of indices i such that a[i] equals a[i+1].\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "4\n1 1 2 2\n",
        "output": "2"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the number of indices i such that a[i] equals a[i+1]."
    ],
    "intuition": "Print the number of indices i such that a[i] equals a[i+1].",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(sum(a[i]==a[i+1] for i in range(n-1)))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    int s=0; for(int i=0;i+1<n;i++) if(a[i]==a[i+1]) s++; cout << s;\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4\n1 1 2 2\n",
        "expectedOutput": "2",
        "hidden": false
      },
      {
        "input": "3\n0 0 -1\n",
        "expectedOutput": "1",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "0",
        "hidden": true
      }
    ]
  },
  {
    "title": "Array Is Sorted",
    "slug": "array-is-sorted",
    "levelNumber": 1,
    "position": 48,
    "difficulty": "EASY",
    "description": "Print Yes if the array is nondecreasing, otherwise No.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "4\n1 1 2 2",
        "output": "Yes"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print Yes if the array is nondecreasing, otherwise No."
    ],
    "intuition": "Print Yes if the array is nondecreasing, otherwise No.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint('Yes' if all(a[i]<=a[i+1] for i in range(n-1)) else 'No')\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    cout << (is_sorted(a.begin(),a.end()) ? \"Yes\" : \"No\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4\n1 1 2 2\n",
        "expectedOutput": "Yes",
        "hidden": false
      },
      {
        "input": "3\n0 0 -1\n",
        "expectedOutput": "No",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "Yes",
        "hidden": true
      }
    ]
  },
  {
    "title": "Count Distinct Elements",
    "slug": "count-distinct-elements",
    "levelNumber": 1,
    "position": 49,
    "difficulty": "EASY",
    "description": "Print the number of distinct values.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "4\n1 1 2 2",
        "output": "2"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the number of distinct values."
    ],
    "intuition": "Print the number of distinct values.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n log n) in C++; expected O(n) in Python",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nprint(len(set(a)))\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    set<long long> s(a.begin(),a.end()); cout << s.size();\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4\n1 1 2 2\n",
        "expectedOutput": "2",
        "hidden": false
      },
      {
        "input": "3\n0 0 -1\n",
        "expectedOutput": "2",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "1",
        "hidden": true
      }
    ]
  },
  {
    "title": "Second Largest Distinct",
    "slug": "second-largest-distinct",
    "levelNumber": 1,
    "position": 50,
    "difficulty": "EASY",
    "description": "Print the second largest distinct value, or None if fewer than two distinct values exist.\nInput: An integer n (1 <= n <= 100), followed by n integers on the next line, each between -1000 and 1000.\nOutput: Print the result.",
    "constraints": "Numeric inputs, if present, are integers with absolute value at most 1000 unless stated otherwise. Text inputs contain at most 100 characters.",
    "examples": [
      {
        "input": "4\n1 1 2 2",
        "output": "1"
      }
    ],
    "companyTags": [],
    "topicTags": [
      "Arrays"
    ],
    "hints": [
      "Identify the input format and required output.",
      "Use this rule: Print the second largest distinct value, or None if fewer than two distinct values exist."
    ],
    "intuition": "Print the second largest distinct value, or None if fewer than two distinct values exist.",
    "explanation": "Read the input, apply the stated rule, and print the result. See the reference implementation for the exact operations.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "pythonStarterCode": "# Read from standard input and print the result.\n# Write your solution here.\n",
    "cppStarterCode": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    // Write your solution here.\n    return 0;\n}\n",
    "pythonSolution": "n=int(input())\na=list(map(int,input().split()))\nb=sorted(set(a),reverse=True)\nprint(b[1] if len(b)>1 else 'None')\n",
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n; cin >> n; vector<long long> a(n); for(auto &x:a) cin >> x;\n    sort(a.rbegin(),a.rend()); a.erase(unique(a.begin(),a.end()),a.end()); if(a.size()<2) cout << \"None\"; else cout << a[1];\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4\n1 1 2 2\n",
        "expectedOutput": "1",
        "hidden": false
      },
      {
        "input": "3\n0 0 -1\n",
        "expectedOutput": "-1",
        "hidden": true
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "None",
        "hidden": true
      }
    ]
  }
];

async function main() {
  for (const [index, title] of levelTitles.entries()) {
    await prisma.level.upsert({
      where: { number: index + 1 },
      update: { title, description: `Learn and practice ${title.toLowerCase()}.` },
      create: { number: index + 1, title, description: `Learn and practice ${title.toLowerCase()}.` },
    });
  }
  for (const item of questions) {
    const { levelNumber, testCases, difficulty, ...data } = item;
    const level = await prisma.level.findUniqueOrThrow({ where: { number: levelNumber } });
    await prisma.$transaction(async (tx) => {
      const problem = await tx.problem.upsert({
        where: { slug: data.slug },
        update: { ...data, difficulty: Difficulty[difficulty as keyof typeof Difficulty], levelId: level.id },
        create: { ...data, difficulty: Difficulty[difficulty as keyof typeof Difficulty], levelId: level.id },
      });
      // Replace tests only for this seeded problem; submissions are preserved.
      await tx.testCase.deleteMany({ where: { problemId: problem.id } });
      await tx.testCase.createMany({ data: testCases.map(t => ({ ...t, problemId: problem.id })) });
    });
  }
  console.log(`Seeded ${levelTitles.length} levels and ${questions.length} problems.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());
