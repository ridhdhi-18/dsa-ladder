// DSA Ladder: 40 levels, 8 exercises per level. Python edition.
const LESSONS = {
 "Programming fundamentals": "Level 1: Programming fundamentals. Work through the eight exercises in order.",
 "Loops and patterns": "Level 2: Loops and patterns. Work through the eight exercises in order.",
 "Number theory basics": "Level 3: Number theory basics. Work through the eight exercises in order.",
 "Arrays fundamentals": "Level 4: Arrays fundamentals. Work through the eight exercises in order.",
 "Strings fundamentals": "Level 5: Strings fundamentals. Work through the eight exercises in order.",
 "Searching": "Level 6: Searching. Work through the eight exercises in order.",
 "Sorting": "Level 7: Sorting. Work through the eight exercises in order.",
 "Hash maps and sets": "Level 8: Hash maps and sets. Work through the eight exercises in order.",
 "Two pointers": "Level 9: Two pointers. Work through the eight exercises in order.",
 "Sliding window": "Level 10: Sliding window. Work through the eight exercises in order.",
 "Recursion": "Level 11: Recursion. Work through the eight exercises in order.",
 "Linked lists": "Level 12: Linked lists. Work through the eight exercises in order.",
 "Stacks": "Level 13: Stacks. Work through the eight exercises in order.",
 "Queues and deques": "Level 14: Queues and deques. Work through the eight exercises in order.",
 "Binary search on answer": "Level 15: Binary search on answer. Work through the eight exercises in order.",
 "Binary trees and rooted trees": "Level 16: Binary trees and rooted trees. Work through the eight exercises in order.",
 "Binary search trees": "Level 17: Binary search trees. Work through the eight exercises in order.",
 "Heaps and priority queues": "Level 18: Heaps and priority queues. Work through the eight exercises in order.",
 "Greedy algorithms": "Level 19: Greedy algorithms. Work through the eight exercises in order.",
 "Backtracking": "Level 20: Backtracking. Work through the eight exercises in order.",
 "Graph fundamentals": "Level 21: Graph fundamentals. Work through the eight exercises in order.",
 "Breadth-first search": "Level 22: Breadth-first search. Work through the eight exercises in order.",
 "Depth-first search": "Level 23: Depth-first search. Work through the eight exercises in order.",
 "Disjoint set union": "Level 24: Disjoint set union. Work through the eight exercises in order.",
 "Topological sorting": "Level 25: Topological sorting. Work through the eight exercises in order.",
 "Dynamic programming basics": "Level 26: Dynamic programming basics. Work through the eight exercises in order.",
 "Two-dimensional DP": "Level 27: Two-dimensional DP. Work through the eight exercises in order.",
 "Tries and prefix strings": "Level 28: Tries and prefix strings. Work through the eight exercises in order.",
 "Bit manipulation": "Level 29: Bit manipulation. Work through the eight exercises in order.",
 "Advanced array techniques": "Level 30: Advanced array techniques. Work through the eight exercises in order.",
 "Range queries and segment trees": "Level 31: Range queries and segment trees. Work through the eight exercises in order.",
 "Fenwick trees": "Level 32: Fenwick trees. Work through the eight exercises in order.",
 "String matching algorithms": "Level 33: String matching algorithms. Work through the eight exercises in order.",
 "Advanced graph algorithms": "Level 34: Advanced graph algorithms. Work through the eight exercises in order.",
 "Monotonic stacks and queues": "Level 35: Monotonic stacks and queues. Work through the eight exercises in order.",
 "Advanced dynamic programming": "Level 36: Advanced dynamic programming. Work through the eight exercises in order.",
 "Tree DP": "Level 37: Tree DP. Work through the eight exercises in order.",
 "Computational geometry": "Level 38: Computational geometry. Work through the eight exercises in order.",
 "Advanced number theory": "Level 39: Advanced number theory. Work through the eight exercises in order.",
 "Mixed interview practice": "Level 40: Mixed interview practice. Work through the eight exercises in order."
};
const QUESTIONS = [
 {
  "id": "L01-01",
  "level": 1,
  "title": "Sum of all numbers",
  "type": "Programming fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Sum of all numbers.\nOne line of space-separated integers (at least one).\nOutput: Sum of the numbers",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: sum of all numbers.",
   "Accumulate each number into a running total."
  ],
  "solution": "Accumulate each number into a running total.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "14"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-2"
   ]
  ]
 },
 {
  "id": "L01-02",
  "level": 1,
  "title": "Largest number",
  "type": "Programming fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Largest number.\nOne line of space-separated integers (at least one).\nOutput: Largest value",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: largest number.",
   "Track the largest value seen so far."
  ],
  "solution": "Track the largest value seen so far.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(max(a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L01-03",
  "level": 1,
  "title": "Smallest number",
  "type": "Programming fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Smallest number.\nOne line of space-separated integers (at least one).\nOutput: Smallest value",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: smallest number.",
   "Track the smallest value seen so far."
  ],
  "solution": "Track the smallest value seen so far.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(min(a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3"
   ]
  ]
 },
 {
  "id": "L01-04",
  "level": 1,
  "title": "Count even numbers",
  "type": "Programming fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Count even numbers.\nOne line of space-separated integers (at least one).\nOutput: Count of even numbers",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count even numbers.",
   "Use remainder modulo 2."
  ],
  "solution": "Use remainder modulo 2.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(x%2==0 for x in a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "4"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "3"
   ]
  ]
 },
 {
  "id": "L01-05",
  "level": 1,
  "title": "Count positive numbers",
  "type": "Programming fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Count positive numbers.\nOne line of space-separated integers (at least one).\nOutput: Count of positive numbers",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count positive numbers.",
   "Check each value against zero."
  ],
  "solution": "Check each value against zero.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(x>0 for x in a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L01-06",
  "level": 1,
  "title": "Reverse the numbers",
  "type": "Programming fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Reverse the numbers.\nOne line of space-separated integers (at least one).\nOutput: Numbers in reverse order",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: reverse the numbers.",
   "Visit the sequence from the end."
  ],
  "solution": "Visit the sequence from the end.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*a[::-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5 1 4 1 3"
   ],
   [
    "-2 0 2 -2\n",
    "-2 2 0 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2 2 0 -3 -3"
   ]
  ]
 },
 {
  "id": "L01-07",
  "level": 1,
  "title": "Absolute values",
  "type": "Programming fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Absolute values.\nOne line of space-separated integers (at least one).\nOutput: Absolute value of each number",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: absolute values.",
   "Remove the sign of each number."
  ],
  "solution": "Remove the sign of each number.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*map(abs,a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 4 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "2 0 2 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "3 3 0 2 2"
   ]
  ]
 },
 {
  "id": "L01-08",
  "level": 1,
  "title": "Sum of squares",
  "type": "Programming fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Sum of squares.\nOne line of space-separated integers (at least one).\nOutput: Sum of squared values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: sum of squares.",
   "Square each number before adding."
  ],
  "solution": "Square each number before adding.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(x*x for x in a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "52"
   ],
   [
    "-2 0 2 -2\n",
    "12"
   ],
   [
    "7\n",
    "49"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "26"
   ]
  ]
 },
 {
  "id": "L02-01",
  "level": 2,
  "title": "Factorial",
  "type": "Loops and patterns",
  "difficulty": "Easy",
  "companies": [],
  "text": "Factorial.\nOne integer n (1 to 100).\nOutput: n factorial",
  "format": "One integer n (1 to 100).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: factorial.",
   "Multiply the integers from 1 through n."
  ],
  "solution": "Multiply the integers from 1 through n.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nv=1\nfor i in range(1,n+1): v*=i\nprint(v)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "479001600"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "25\n",
    "15511210043330985984000000"
   ]
  ]
 },
 {
  "id": "L02-02",
  "level": 2,
  "title": "First n Fibonacci terms",
  "type": "Loops and patterns",
  "difficulty": "Easy",
  "companies": [],
  "text": "First n Fibonacci terms.\nOne integer n (1 to 100).\nOutput: First n terms starting at 0",
  "format": "One integer n (1 to 100).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: first n fibonacci terms.",
   "Keep the previous two terms."
  ],
  "solution": "Keep the previous two terms.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\na,b=0,1\nfor i in range(n):\n print(a,end=' '); a,b=b,a+b\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "0 1 1 2 3 5 8 13 21 34 55 89"
   ],
   [
    "1\n",
    "0"
   ],
   [
    "25\n",
    "0 1 1 2 3 5 8 13 21 34 55 89 144 233 377 610 987 1597 2584 4181 6765 10946 17711 28657 46368"
   ]
  ]
 },
 {
  "id": "L02-03",
  "level": 2,
  "title": "Sum of first n odd numbers",
  "type": "Loops and patterns",
  "difficulty": "Easy",
  "companies": [],
  "text": "Sum of first n odd numbers.\nOne integer n (1 to 100).\nOutput: Sum of the first n odd numbers",
  "format": "One integer n (1 to 100).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: sum of first n odd numbers.",
   "Step by two starting at 1."
  ],
  "solution": "Step by two starting at 1.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nprint(sum(range(1,2*n,2)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "144"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "25\n",
    "625"
   ]
  ]
 },
 {
  "id": "L02-04",
  "level": 2,
  "title": "Digit sum",
  "type": "Loops and patterns",
  "difficulty": "Easy",
  "companies": [],
  "text": "Digit sum.\nOne integer n (1 to 100).\nOutput: Sum of decimal digits",
  "format": "One integer n (1 to 100).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: digit sum.",
   "Extract digits or convert to text."
  ],
  "solution": "Extract digits or convert to text.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nprint(sum(map(int,str(n))))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "3"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "25\n",
    "7"
   ]
  ]
 },
 {
  "id": "L02-05",
  "level": 2,
  "title": "Reverse integer",
  "type": "Loops and patterns",
  "difficulty": "Easy",
  "companies": [],
  "text": "Reverse integer.\nOne integer n (1 to 100).\nOutput: Reversed integer",
  "format": "One integer n (1 to 100).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: reverse integer.",
   "Reverse the decimal representation."
  ],
  "solution": "Reverse the decimal representation.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nprint(int(str(n)[::-1]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "21"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "25\n",
    "52"
   ]
  ]
 },
 {
  "id": "L02-06",
  "level": 2,
  "title": "Count divisors",
  "type": "Loops and patterns",
  "difficulty": "Easy",
  "companies": [],
  "text": "Count divisors.\nOne integer n (1 to 100).\nOutput: Number of positive divisors",
  "format": "One integer n (1 to 100).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count divisors.",
   "Check divisibility for each candidate."
  ],
  "solution": "Check divisibility for each candidate.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nprint(sum(n%i==0 for i in range(1,n+1)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "6"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "25\n",
    "3"
   ]
  ]
 },
 {
  "id": "L02-07",
  "level": 2,
  "title": "Multiplication table",
  "type": "Loops and patterns",
  "difficulty": "Easy",
  "companies": [],
  "text": "Multiplication table.\nOne integer n (1 to 100).\nOutput: Products from n times 1 through n times 10 on one line",
  "format": "One integer n (1 to 100).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: multiplication table.",
   "Repeat multiplication ten times."
  ],
  "solution": "Repeat multiplication ten times.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nfor i in range(1,11): print(n*i,end=' ')\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "12 24 36 48 60 72 84 96 108 120"
   ],
   [
    "1\n",
    "1 2 3 4 5 6 7 8 9 10"
   ],
   [
    "25\n",
    "25 50 75 100 125 150 175 200 225 250"
   ]
  ]
 },
 {
  "id": "L02-08",
  "level": 2,
  "title": "Right triangle of stars",
  "type": "Loops and patterns",
  "difficulty": "Easy",
  "companies": [],
  "text": "Right triangle of stars.\nOne integer n (1 to 100).\nOutput: Rows of stars from 1 to n",
  "format": "One integer n (1 to 100).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: right triangle of stars.",
   "Use the row number as the star count."
  ],
  "solution": "Use the row number as the star count.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nfor i in range(1,n+1): print('*'*i)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "*\n**\n***\n****\n*****\n******\n*******\n********\n*********\n**********\n***********\n************"
   ],
   [
    "1\n",
    "*"
   ],
   [
    "25\n",
    "*\n**\n***\n****\n*****\n******\n*******\n********\n*********\n**********\n***********\n************\n*************\n**************\n***************\n****************\n*****************\n******************\n*******************\n********************\n*********************\n**********************\n***********************\n************************\n*************************"
   ]
  ]
 },
 {
  "id": "L03-01",
  "level": 3,
  "title": "Greatest common divisor",
  "type": "Number theory basics",
  "difficulty": "Easy",
  "companies": [],
  "text": "Greatest common divisor.\nOne line containing two positive integers a b (1 to 10000).\nOutput: GCD",
  "format": "One line containing two positive integers a b (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: greatest common divisor.",
   "Use Euclid\u2019s algorithm."
  ],
  "solution": "Use Euclid\u2019s algorithm.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a,b=map(int,input().split())\nimport math\nprint(math.gcd(a,b))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12 18\n",
    "6"
   ],
   [
    "7 1\n",
    "1"
   ],
   [
    "25 10\n",
    "5"
   ]
  ]
 },
 {
  "id": "L03-02",
  "level": 3,
  "title": "Least common multiple",
  "type": "Number theory basics",
  "difficulty": "Easy",
  "companies": [],
  "text": "Least common multiple.\nOne line containing two positive integers a b (1 to 10000).\nOutput: LCM",
  "format": "One line containing two positive integers a b (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: least common multiple.",
   "Divide the product by the GCD."
  ],
  "solution": "Divide the product by the GCD.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a,b=map(int,input().split())\nimport math\nprint(a*b//math.gcd(a,b))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12 18\n",
    "36"
   ],
   [
    "7 1\n",
    "7"
   ],
   [
    "25 10\n",
    "50"
   ]
  ]
 },
 {
  "id": "L03-03",
  "level": 3,
  "title": "Are coprime",
  "type": "Number theory basics",
  "difficulty": "Easy",
  "companies": [],
  "text": "Are coprime.\nOne line containing two positive integers a b (1 to 10000).\nOutput: 1 if coprime else 0",
  "format": "One line containing two positive integers a b (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: are coprime.",
   "Coprime numbers have GCD 1."
  ],
  "solution": "Coprime numbers have GCD 1.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a,b=map(int,input().split())\nimport math\nprint(int(math.gcd(a,b)==1))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12 18\n",
    "0"
   ],
   [
    "7 1\n",
    "1"
   ],
   [
    "25 10\n",
    "0"
   ]
  ]
 },
 {
  "id": "L03-04",
  "level": 3,
  "title": "Divisibility",
  "type": "Number theory basics",
  "difficulty": "Easy",
  "companies": [],
  "text": "Divisibility.\nOne line containing two positive integers a b (1 to 10000).\nOutput: 1 if a is divisible by b else 0",
  "format": "One line containing two positive integers a b (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: divisibility.",
   "Check the remainder."
  ],
  "solution": "Check the remainder.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a,b=map(int,input().split())\nprint(int(a%b==0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12 18\n",
    "0"
   ],
   [
    "7 1\n",
    "1"
   ],
   [
    "25 10\n",
    "0"
   ]
  ]
 },
 {
  "id": "L03-05",
  "level": 3,
  "title": "Modular sum",
  "type": "Number theory basics",
  "difficulty": "Easy",
  "companies": [],
  "text": "Modular sum.\nOne line containing two positive integers a b (1 to 10000).\nOutput: Sum modulo 7",
  "format": "One line containing two positive integers a b (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: modular sum.",
   "Reduce the sum by the modulus."
  ],
  "solution": "Reduce the sum by the modulus.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a,b=map(int,input().split())\nprint((a+b)%7)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12 18\n",
    "2"
   ],
   [
    "7 1\n",
    "1"
   ],
   [
    "25 10\n",
    "0"
   ]
  ]
 },
 {
  "id": "L03-06",
  "level": 3,
  "title": "Modular product",
  "type": "Number theory basics",
  "difficulty": "Easy",
  "companies": [],
  "text": "Modular product.\nOne line containing two positive integers a b (1 to 10000).\nOutput: Product modulo 7",
  "format": "One line containing two positive integers a b (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: modular product.",
   "Reduce the product by the modulus."
  ],
  "solution": "Reduce the product by the modulus.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a,b=map(int,input().split())\nprint(a*b%7)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12 18\n",
    "6"
   ],
   [
    "7 1\n",
    "0"
   ],
   [
    "25 10\n",
    "5"
   ]
  ]
 },
 {
  "id": "L03-07",
  "level": 3,
  "title": "Integer power",
  "type": "Number theory basics",
  "difficulty": "Easy",
  "companies": [],
  "text": "Integer power.\nOne line containing two positive integers a b (1 to 1000).\nOutput: a raised to b",
  "format": "One line containing two positive integers a b (1 to 1000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: integer power.",
   "Use repeated squaring or built-in power."
  ],
  "solution": "Use repeated squaring or built-in power.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a,b=map(int,input().split())\nprint(pow(a,b))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12 18\n",
    "26623333280885243904"
   ],
   [
    "7 1\n",
    "7"
   ],
   [
    "25 10\n",
    "95367431640625"
   ]
  ]
 },
 {
  "id": "L03-08",
  "level": 3,
  "title": "Modular power",
  "type": "Number theory basics",
  "difficulty": "Easy",
  "companies": [],
  "text": "Modular power.\nOne line containing two positive integers a b (1 to 10000).\nOutput: a to power b modulo 1000000007",
  "format": "One line containing two positive integers a b (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: modular power.",
   "Use modular exponentiation."
  ],
  "solution": "Use modular exponentiation.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a,b=map(int,input().split())\nprint(pow(a,b,1000000007))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12 18\n",
    "521912246"
   ],
   [
    "7 1\n",
    "7"
   ],
   [
    "25 10\n",
    "430973056"
   ]
  ]
 },
 {
  "id": "L04-01",
  "level": 4,
  "title": "Second largest distinct",
  "type": "Arrays fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Second largest distinct.\nOne line of space-separated integers (at least one).\nOutput: Second largest distinct value or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: second largest distinct.",
   "Remove duplicates before ranking."
  ],
  "solution": "Remove duplicates before ranking.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nv=sorted(set(a),reverse=True)\nprint(v[1] if len(v)>1 else 'NONE')\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L04-02",
  "level": 4,
  "title": "Array range",
  "type": "Arrays fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Array range.\nOne line of space-separated integers (at least one).\nOutput: Maximum minus minimum",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: array range.",
   "Find both extremes."
  ],
  "solution": "Find both extremes.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(max(a)-min(a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4"
   ],
   [
    "-2 0 2 -2\n",
    "4"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "5"
   ]
  ]
 },
 {
  "id": "L04-03",
  "level": 4,
  "title": "First maximum index",
  "type": "Arrays fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "First maximum index.\nOne line of space-separated integers (at least one).\nOutput: Zero-based index of first maximum",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: first maximum index.",
   "Track the first best position."
  ],
  "solution": "Track the first best position.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(a.index(max(a)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "3"
   ]
  ]
 },
 {
  "id": "L04-04",
  "level": 4,
  "title": "Adjacent equal pairs",
  "type": "Arrays fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Adjacent equal pairs.\nOne line of space-separated integers (at least one).\nOutput: Number of equal adjacent pairs",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: adjacent equal pairs.",
   "Compare neighboring elements."
  ],
  "solution": "Compare neighboring elements.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(a[i]==a[i-1] for i in range(1,n)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L04-05",
  "level": 4,
  "title": "Is sorted",
  "type": "Arrays fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Is sorted.\nOne line of space-separated integers (at least one).\nOutput: 1 if nondecreasing else 0",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: is sorted.",
   "Check each adjacent pair."
  ],
  "solution": "Check each adjacent pair.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(int(all(a[i]>=a[i-1] for i in range(1,n))))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L04-06",
  "level": 4,
  "title": "Rotate left once",
  "type": "Arrays fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Rotate left once.\nOne line of space-separated integers (at least one).\nOutput: Array after one left rotation",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: rotate left once.",
   "Move the first element to the end."
  ],
  "solution": "Move the first element to the end.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*(a[1:]+a[:1]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 4 1 5 3"
   ],
   [
    "-2 0 2 -2\n",
    "0 2 -2 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 0 2 2 -3"
   ]
  ]
 },
 {
  "id": "L04-07",
  "level": 4,
  "title": "Prefix sums",
  "type": "Arrays fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Prefix sums.\nOne line of space-separated integers (at least one).\nOutput: Prefix sums including each position",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: prefix sums.",
   "Maintain a running sum."
  ],
  "solution": "Maintain a running sum.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport itertools\nprint(*itertools.accumulate(a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 4 8 9 14"
   ],
   [
    "-2 0 2 -2\n",
    "-2 -2 0 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -6 -6 -4 -2"
   ]
  ]
 },
 {
  "id": "L04-08",
  "level": 4,
  "title": "Maximum adjacent difference",
  "type": "Arrays fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Maximum adjacent difference.\nOne line of space-separated integers (at least one).\nOutput: Largest absolute adjacent difference or 0 for one element",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum adjacent difference.",
   "Scan neighboring pairs."
  ],
  "solution": "Scan neighboring pairs.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(max((abs(a[i]-a[i-1]) for i in range(1,n)),default=0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4"
   ],
   [
    "-2 0 2 -2\n",
    "4"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "3"
   ]
  ]
 },
 {
  "id": "L05-01",
  "level": 5,
  "title": "Reverse a string",
  "type": "Strings fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Reverse a string.\nOne nonempty lowercase string s.\nOutput: Reversed string",
  "format": "One nonempty lowercase string s.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: reverse a string.",
   "Read characters from right to left."
  ],
  "solution": "Read characters from right to left.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(s[::-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "abacaba"
   ],
   [
    "aab\n",
    "baa"
   ],
   [
    "x\n",
    "x"
   ]
  ]
 },
 {
  "id": "L05-02",
  "level": 5,
  "title": "Palindrome check",
  "type": "Strings fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Palindrome check.\nOne nonempty lowercase string s.\nOutput: 1 if palindrome else 0",
  "format": "One nonempty lowercase string s.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: palindrome check.",
   "Compare the string with its reverse."
  ],
  "solution": "Compare the string with its reverse.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(int(s==s[::-1]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "1"
   ],
   [
    "aab\n",
    "0"
   ],
   [
    "x\n",
    "1"
   ]
  ]
 },
 {
  "id": "L05-03",
  "level": 5,
  "title": "Count vowels",
  "type": "Strings fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Count vowels.\nOne nonempty lowercase string s.\nOutput: Number of vowels",
  "format": "One nonempty lowercase string s.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count vowels.",
   "Check membership in the vowel set."
  ],
  "solution": "Check membership in the vowel set.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(sum(c in 'aeiou' for c in s))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "4"
   ],
   [
    "aab\n",
    "2"
   ],
   [
    "x\n",
    "0"
   ]
  ]
 },
 {
  "id": "L05-04",
  "level": 5,
  "title": "First character occurring once",
  "type": "Strings fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "First character occurring once.\nOne nonempty lowercase string s.\nOutput: First unique character or NONE",
  "format": "One nonempty lowercase string s.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: first character occurring once.",
   "Count frequencies then scan in original order."
  ],
  "solution": "Count frequencies then scan in original order.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nfrom collections import Counter\nc=Counter(s)\nprint(next((x for x in s if c[x]==1),'NONE'))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "c"
   ],
   [
    "aab\n",
    "b"
   ],
   [
    "x\n",
    "x"
   ]
  ]
 },
 {
  "id": "L05-05",
  "level": 5,
  "title": "Character run compression",
  "type": "Strings fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Character run compression.\nOne nonempty lowercase string s.\nOutput: Each run as character followed by count",
  "format": "One nonempty lowercase string s.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: character run compression.",
   "Group consecutive equal characters."
  ],
  "solution": "Group consecutive equal characters.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nimport itertools\nprint(''.join(c+str(len(list(g))) for c,g in itertools.groupby(s)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "a1b1a1c1a1b1a1"
   ],
   [
    "aab\n",
    "a2b1"
   ],
   [
    "x\n",
    "x1"
   ]
  ]
 },
 {
  "id": "L05-06",
  "level": 5,
  "title": "Distinct characters",
  "type": "Strings fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Distinct characters.\nOne nonempty lowercase string s.\nOutput: Number of distinct characters",
  "format": "One nonempty lowercase string s.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: distinct characters.",
   "Use a set."
  ],
  "solution": "Use a set.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(len(set(s)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "3"
   ],
   [
    "aab\n",
    "2"
   ],
   [
    "x\n",
    "1"
   ]
  ]
 },
 {
  "id": "L05-07",
  "level": 5,
  "title": "Sort characters",
  "type": "Strings fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Sort the characters of s in ascending order.\nOne nonempty lowercase string s.\nOutput: Sorted string.",
  "format": "One nonempty lowercase string s.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Compare characters alphabetically.",
   "Sort and join the characters."
  ],
  "solution": "Sort the characters and join them.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(''.join(sorted(s)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "aaaabbc"
   ],
   [
    "aab\n",
    "aab"
   ],
   [
    "x\n",
    "x"
   ]
  ]
 },
 {
  "id": "L05-08",
  "level": 5,
  "title": "Longest run",
  "type": "Strings fundamentals",
  "difficulty": "Easy",
  "companies": [],
  "text": "Longest run.\nOne nonempty lowercase string s.\nOutput: Length of longest equal-character run",
  "format": "One nonempty lowercase string s.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest run.",
   "Count consecutive repeats."
  ],
  "solution": "Count consecutive repeats.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nimport itertools\nprint(max(len(list(g)) for _,g in itertools.groupby(s)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "1"
   ],
   [
    "aab\n",
    "2"
   ],
   [
    "x\n",
    "1"
   ]
  ]
 },
 {
  "id": "L06-01",
  "level": 6,
  "title": "Find first zero",
  "type": "Searching",
  "difficulty": "Easy",
  "companies": [],
  "text": "Find first zero.\nOne line of space-separated integers (at least one).\nOutput: First zero index or -1",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: find first zero.",
   "Scan from the beginning."
  ],
  "solution": "Scan from the beginning.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(a.index(0) if 0 in a else -1)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "-1"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "-1"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L06-02",
  "level": 6,
  "title": "Linear search for maximum",
  "type": "Searching",
  "difficulty": "Easy",
  "companies": [],
  "text": "Linear search for maximum.\nOne line of space-separated integers (at least one).\nOutput: First index of maximum",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: linear search for maximum.",
   "Track the best index."
  ],
  "solution": "Track the best index.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(next(i for i,x in enumerate(a) if x==max(a)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "3"
   ]
  ]
 },
 {
  "id": "L06-03",
  "level": 6,
  "title": "Count occurrences of minimum",
  "type": "Searching",
  "difficulty": "Easy",
  "companies": [],
  "text": "Count occurrences of minimum.\nOne line of space-separated integers (at least one).\nOutput: Frequency of minimum",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count occurrences of minimum.",
   "Find the minimum then count it."
  ],
  "solution": "Find the minimum then count it.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(a.count(min(a)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L06-04",
  "level": 6,
  "title": "Find last occurrence of first value",
  "type": "Searching",
  "difficulty": "Easy",
  "companies": [],
  "text": "Find last occurrence of first value.\nOne line of space-separated integers (at least one).\nOutput: Last index of the first value",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: find last occurrence of first value.",
   "Search from the right."
  ],
  "solution": "Search from the right.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(n-1-a[::-1].index(a[0]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "3"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L06-05",
  "level": 6,
  "title": "Find closest to zero",
  "type": "Searching",
  "difficulty": "Easy",
  "companies": [],
  "text": "Find closest to zero.\nOne line of space-separated integers (at least one).\nOutput: Value closest to zero, smaller on ties",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: find closest to zero.",
   "Compare absolute values."
  ],
  "solution": "Compare absolute values.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(min(a,key=lambda x:(abs(x),x)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L06-06",
  "level": 6,
  "title": "Binary search membership",
  "type": "Searching",
  "difficulty": "Easy",
  "companies": [],
  "text": "Binary search membership.\nOne line of space-separated integers (at least one).\nOutput: 1 if zero occurs else 0",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: binary search membership.",
   "Sort then use binary search for zero."
  ],
  "solution": "Sort then use binary search for zero.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport bisect\nb=sorted(a)\nprint(int(bisect.bisect_left(b,0)<n and 0 in b))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L06-07",
  "level": 6,
  "title": "Lower bound of zero",
  "type": "Searching",
  "difficulty": "Easy",
  "companies": [],
  "text": "Lower bound of zero.\nOne line of space-separated integers (at least one).\nOutput: Number of values strictly below zero",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: lower bound of zero.",
   "Find the first position not below zero in sorted order."
  ],
  "solution": "Find the first position not below zero in sorted order.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport bisect\nprint(bisect.bisect_left(sorted(a),0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L06-08",
  "level": 6,
  "title": "Upper bound of zero",
  "type": "Searching",
  "difficulty": "Easy",
  "companies": [],
  "text": "Upper bound of zero.\nOne line of space-separated integers (at least one).\nOutput: Number of values at most zero",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: upper bound of zero.",
   "Find the first position above zero in sorted order."
  ],
  "solution": "Find the first position above zero in sorted order.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport bisect\nprint(bisect.bisect_right(sorted(a),0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "3"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "3"
   ]
  ]
 },
 {
  "id": "L07-01",
  "level": 7,
  "title": "Ascending order",
  "type": "Sorting",
  "difficulty": "Easy",
  "companies": [],
  "text": "Ascending order.\nOne line of space-separated integers (at least one).\nOutput: Sorted values ascending",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: ascending order.",
   "Compare values and order them."
  ],
  "solution": "Compare values and order them.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*sorted(a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 1 3 4 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 -2 0 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2 2"
   ]
  ]
 },
 {
  "id": "L07-02",
  "level": 7,
  "title": "Descending order",
  "type": "Sorting",
  "difficulty": "Easy",
  "companies": [],
  "text": "Descending order.\nOne line of space-separated integers (at least one).\nOutput: Sorted values descending",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: descending order.",
   "Reverse the comparison."
  ],
  "solution": "Reverse the comparison.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*sorted(a,reverse=True))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5 4 3 1 1"
   ],
   [
    "-2 0 2 -2\n",
    "2 0 -2 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2 2 0 -3 -3"
   ]
  ]
 },
 {
  "id": "L07-03",
  "level": 7,
  "title": "Sort by absolute value",
  "type": "Sorting",
  "difficulty": "Easy",
  "companies": [],
  "text": "Sort by absolute value.\nOne line of space-separated integers (at least one).\nOutput: Values ordered by absolute value then value",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: sort by absolute value.",
   "Use a custom key."
  ],
  "solution": "Use a custom key.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*sorted(a,key=lambda x:(abs(x),x)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 1 3 4 5"
   ],
   [
    "-2 0 2 -2\n",
    "0 -2 -2 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0 2 2 -3 -3"
   ]
  ]
 },
 {
  "id": "L07-04",
  "level": 7,
  "title": "Remove duplicates and sort",
  "type": "Sorting",
  "difficulty": "Easy",
  "companies": [],
  "text": "Remove duplicates and sort.\nOne line of space-separated integers (at least one).\nOutput: Distinct values ascending",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: remove duplicates and sort.",
   "Deduplicate before sorting."
  ],
  "solution": "Deduplicate before sorting.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*sorted(set(a)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 3 4 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 0 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 0 2"
   ]
  ]
 },
 {
  "id": "L07-05",
  "level": 7,
  "title": "Median lower",
  "type": "Sorting",
  "difficulty": "Easy",
  "companies": [],
  "text": "Median lower.\nOne line of space-separated integers (at least one).\nOutput: Lower median of sorted values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: median lower.",
   "Use index (n-1)//2."
  ],
  "solution": "Use index (n-1)//2.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sorted(a)[(n-1)//2])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L07-06",
  "level": 7,
  "title": "Kth largest with duplicates",
  "type": "Sorting",
  "difficulty": "Easy",
  "companies": [],
  "text": "Kth largest with duplicates.\nOne line of space-separated integers (at least one).\nOutput: Value at zero-based index n//2 in descending order",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: kth largest with duplicates.",
   "Sort and select."
  ],
  "solution": "Sort and select.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sorted(a,reverse=True)[n//2])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L07-07",
  "level": 7,
  "title": "Sort even values only",
  "type": "Sorting",
  "difficulty": "Easy",
  "companies": [],
  "text": "Sort even values only.\nOne line of space-separated integers (at least one).\nOutput: Array with only even positions (values divisible by 2) sorted",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: sort even values only.",
   "Extract even values and put them back in order."
  ],
  "solution": "Extract even values and put them back in order.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=iter(sorted(x for x in a if x%2==0))\nprint(*(next(b) if x%2==0 else x for x in a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 4 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 -2 0 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2 2"
   ]
  ]
 },
 {
  "id": "L07-08",
  "level": 7,
  "title": "Inversion count",
  "type": "Sorting",
  "difficulty": "Easy",
  "companies": [],
  "text": "Inversion count.\nOne line of space-separated integers (at least one).\nOutput: Number of inverted pairs",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: inversion count.",
   "Count pairs i less than j with a[i] greater than a[j]."
  ],
  "solution": "Count pairs i less than j with a[i] greater than a[j].",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(a[i]>a[j] for i in range(n) for j in range(i+1,n)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L08-01",
  "level": 8,
  "title": "Frequency of each value",
  "type": "Hash maps and sets",
  "difficulty": "Easy",
  "companies": [],
  "text": "Frequency of each value.\nOne line of space-separated integers (at least one).\nOutput: One line per value: value and count, ascending by value",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: frequency of each value.",
   "Count with a map."
  ],
  "solution": "Count with a map.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import Counter\nc=Counter(a)\nfor x in sorted(c): print(x,c[x])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 2\n3 1\n4 1\n5 1"
   ],
   [
    "-2 0 2 -2\n",
    "-2 2\n0 1\n2 1"
   ],
   [
    "7\n",
    "7 1"
   ],
   [
    "0\n",
    "0 1"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 2\n0 1\n2 2"
   ]
  ]
 },
 {
  "id": "L08-02",
  "level": 8,
  "title": "First repeated value",
  "type": "Hash maps and sets",
  "difficulty": "Easy",
  "companies": [],
  "text": "First repeated value.\nOne line of space-separated integers (at least one).\nOutput: First value whose second occurrence is encountered, or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: first repeated value.",
   "Track seen values."
  ],
  "solution": "Track seen values.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nseen=set()\nans='NONE'\nfor x in a:\n if x in seen: ans=x; break\n seen.add(x)\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3"
   ]
  ]
 },
 {
  "id": "L08-03",
  "level": 8,
  "title": "Unique values in original order",
  "type": "Hash maps and sets",
  "difficulty": "Easy",
  "companies": [],
  "text": "Unique values in original order.\nOne line of space-separated integers (at least one).\nOutput: Distinct values in first appearance order",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: unique values in original order.",
   "Use an insertion ordered map."
  ],
  "solution": "Use an insertion ordered map.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*dict.fromkeys(a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 4 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 0 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 0 2"
   ]
  ]
 },
 {
  "id": "L08-04",
  "level": 8,
  "title": "Most frequent value",
  "type": "Hash maps and sets",
  "difficulty": "Easy",
  "companies": [],
  "text": "Most frequent value.\nOne line of space-separated integers (at least one).\nOutput: Most frequent value, smallest on ties",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: most frequent value.",
   "Count then compare frequencies."
  ],
  "solution": "Count then compare frequencies.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import Counter\nc=Counter(a)\nprint(min(c,key=lambda x:(-c[x],x)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3"
   ]
  ]
 },
 {
  "id": "L08-05",
  "level": 8,
  "title": "Pair sum zero exists",
  "type": "Hash maps and sets",
  "difficulty": "Easy",
  "companies": [],
  "text": "Pair sum zero exists.\nOne line of space-separated integers (at least one).\nOutput: 1 if two distinct indices sum to zero else 0",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: pair sum zero exists.",
   "Look up the complement before inserting."
  ],
  "solution": "Look up the complement before inserting.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nseen=set(); ok=False\nfor x in a:\n if -x in seen: ok=True\n seen.add(x)\nprint(int(ok))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L08-06",
  "level": 8,
  "title": "Count equal pairs",
  "type": "Hash maps and sets",
  "difficulty": "Easy",
  "companies": [],
  "text": "Count equal pairs.\nOne line of space-separated integers (at least one).\nOutput: Number of equal index pairs",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count equal pairs.",
   "For each frequency f add f*(f-1)/2."
  ],
  "solution": "For each frequency f add f*(f-1)/2.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import Counter\nprint(sum(v*(v-1)//2 for v in Counter(a).values()))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L08-07",
  "level": 8,
  "title": "Longest consecutive sequence",
  "type": "Hash maps and sets",
  "difficulty": "Easy",
  "companies": [],
  "text": "Longest consecutive sequence.\nOne line of space-separated integers (at least one).\nOutput: Length of longest consecutive integer sequence",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest consecutive sequence.",
   "Start only at values without a predecessor."
  ],
  "solution": "Start only at values without a predecessor.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=set(a); best=0\nfor x in b:\n if x-1 not in b:\n  y=x\n  while y in b: y+=1\n  best=max(best,y-x)\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L08-08",
  "level": 8,
  "title": "Contains zero",
  "type": "Hash maps and sets",
  "difficulty": "Easy",
  "companies": [],
  "text": "Unique intersection with zero.\nOne line of space-separated integers (at least one).\nOutput: 1 if zero occurs else 0",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: unique intersection with zero.",
   "Use set membership."
  ],
  "solution": "Use set membership.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(int(0 in set(a)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L09-01",
  "level": 9,
  "title": "Pair closest to zero",
  "type": "Two pointers",
  "difficulty": "Easy",
  "companies": [],
  "text": "Pair closest to zero.\nOne line of space-separated integers (at least one).\nOutput: Pair sum closest to zero, smaller sum on ties, or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: pair closest to zero.",
   "Sort and move the pointer indicated by the sign."
  ],
  "solution": "Sort and move the pointer indicated by the sign.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(a); l=0; r=n-1; best=None\nwhile l<r:\n v=b[l]+b[r]\n if best is None or (abs(v),v)<(abs(best),best): best=v\n if v<0: l+=1\n else: r-=1\nprint(best if best is not None else 'NONE')\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "-1"
   ]
  ]
 },
 {
  "id": "L09-02",
  "level": 9,
  "title": "Count pairs summing to zero",
  "type": "Two pointers",
  "difficulty": "Easy",
  "companies": [],
  "text": "Count pairs summing to zero.\nOne line of space-separated integers (at least one).\nOutput: Number of index pairs summing to zero",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count pairs summing to zero.",
   "Sort and count duplicate runs when the sum is zero."
  ],
  "solution": "Sort and count duplicate runs when the sum is zero.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(a); l=0; r=n-1; ans=0\nwhile l<r:\n v=b[l]+b[r]\n if v<0: l+=1\n elif v>0: r-=1\n elif b[l]==b[r]: ans+=(r-l+1)*(r-l)//2; break\n else:\n  x=b[l]; y=b[r]; c=d=0\n  while l<=r and b[l]==x: c+=1; l+=1\n  while r>=l and b[r]==y: d+=1; r-=1\n  ans+=c*d\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L09-03",
  "level": 9,
  "title": "Remove sorted duplicates",
  "type": "Two pointers",
  "difficulty": "Easy",
  "companies": [],
  "text": "Remove sorted duplicates.\nOne line of space-separated integers (at least one).\nOutput: Distinct values ascending",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: remove sorted duplicates.",
   "Use a write list while scanning sorted values."
  ],
  "solution": "Use a write list while scanning sorted values.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(a); out=[]\nfor x in b:\n if not out or out[-1]!=x: out.append(x)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 3 4 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 0 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 0 2"
   ]
  ]
 },
 {
  "id": "L09-04",
  "level": 9,
  "title": "Move zeros to end",
  "type": "Two pointers",
  "difficulty": "Easy",
  "companies": [],
  "text": "Move zeros to end.\nOne line of space-separated integers (at least one).\nOutput: Array with zeros at end, nonzeros in original order",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: move zeros to end.",
   "Maintain the relative order of nonzeros."
  ],
  "solution": "Maintain the relative order of nonzeros.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*([x for x in a if x!=0]+[0]*a.count(0)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 4 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 2 -2 0"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 2 2 0"
   ]
  ]
 },
 {
  "id": "L09-05",
  "level": 9,
  "title": "Merge with reverse",
  "type": "Two pointers",
  "difficulty": "Easy",
  "companies": [],
  "text": "Merge with reverse.\nOne line of space-separated integers (at least one).\nOutput: Sorted values alternating smallest then largest",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: merge with reverse.",
   "Take from both ends."
  ],
  "solution": "Take from both ends.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(a); l=0; r=n-1; out=[]\nwhile l<=r:\n  out.append(b[l]); l+=1\n  if l<=r: out.append(b[r]); r-=1\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 5 1 4 3"
   ],
   [
    "-2 0 2 -2\n",
    "-2 2 -2 0"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 2 -3 2 0"
   ]
  ]
 },
 {
  "id": "L09-06",
  "level": 9,
  "title": "Squares sorted",
  "type": "Two pointers",
  "difficulty": "Easy",
  "companies": [],
  "text": "Squares sorted.\nOne line of space-separated integers (at least one).\nOutput: Squares in ascending order",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Square the values in ascending order of magnitude.",
   "Sort first, then use two pointers."
  ],
  "solution": "Sort the values first, then compare absolute values at both ends and fill from the largest square.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\na=sorted(a); l=0; r=n-1; out=[]\nwhile l<=r:\n if abs(a[l])>abs(a[r]): out.append(a[l]**2); l+=1\n else: out.append(a[r]**2); r-=1\nprint(*out[::-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 1 9 16 25"
   ],
   [
    "-2 0 2 -2\n",
    "0 4 4 4"
   ],
   [
    "7\n",
    "49"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0 4 4 9 9"
   ]
  ]
 },
 {
  "id": "L09-07",
  "level": 9,
  "title": "Partition negatives",
  "type": "Two pointers",
  "difficulty": "Easy",
  "companies": [],
  "text": "Partition negatives.\nOne line of space-separated integers (at least one).\nOutput: Negatives then nonnegatives, stable within each group",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: partition negatives.",
   "Partition by sign."
  ],
  "solution": "Partition by sign.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*([x for x in a if x<0]+[x for x in a if x>=0]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 4 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 -2 0 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2 2"
   ]
  ]
 },
 {
  "id": "L09-08",
  "level": 9,
  "title": "Pair sum maximum",
  "type": "Two pointers",
  "difficulty": "Easy",
  "companies": [],
  "text": "Pair sum maximum.\nOne line of space-separated integers (at least one).\nOutput: Maximum sum of two distinct indices or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: pair sum maximum.",
   "Choose the two largest values."
  ],
  "solution": "Choose the two largest values.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(sorted(a,reverse=True)[:2]) if n>=2 else 'NONE')\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "9"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "4"
   ]
  ]
 },
 {
  "id": "L10-01",
  "level": 10,
  "title": "Maximum sum of two adjacent values",
  "type": "Sliding window",
  "difficulty": "Easy",
  "companies": [],
  "text": "Maximum sum of two adjacent values.\nOne line of space-separated integers (at least one).\nOutput: Maximum sum of a length-2 window or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum sum of two adjacent values.",
   "Slide a window of size two."
  ],
  "solution": "Slide a window of size two.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(max((a[i]+a[i+1] for i in range(n-1)),default='NONE'))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "6"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "4"
   ]
  ]
 },
 {
  "id": "L10-02",
  "level": 10,
  "title": "Maximum sum of three adjacent values",
  "type": "Sliding window",
  "difficulty": "Easy",
  "companies": [],
  "text": "Maximum sum of three adjacent values.\nOne line of space-separated integers (at least one).\nOutput: Maximum sum of a length-3 window or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum sum of three adjacent values.",
   "Update the sum as the window moves."
  ],
  "solution": "Update the sum as the window moves.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(max((sum(a[i:i+3]) for i in range(n-2)),default='NONE'))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "10"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "4"
   ]
  ]
 },
 {
  "id": "L10-03",
  "level": 10,
  "title": "Minimum sum of two adjacent values",
  "type": "Sliding window",
  "difficulty": "Easy",
  "companies": [],
  "text": "Minimum sum of two adjacent values.\nOne line of space-separated integers (at least one).\nOutput: Minimum sum of a length-2 window or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum sum of two adjacent values.",
   "Track the smallest window sum."
  ],
  "solution": "Track the smallest window sum.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(min((a[i]+a[i+1] for i in range(n-1)),default='NONE'))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "-6"
   ]
  ]
 },
 {
  "id": "L10-04",
  "level": 10,
  "title": "Count positive adjacent pairs",
  "type": "Sliding window",
  "difficulty": "Easy",
  "companies": [],
  "text": "Count positive adjacent pairs.\nOne line of space-separated integers (at least one).\nOutput: Number of length-2 windows with positive sum",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count positive adjacent pairs.",
   "Check each adjacent pair."
  ],
  "solution": "Check each adjacent pair.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(a[i]+a[i+1]>0 for i in range(n-1)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L10-05",
  "level": 10,
  "title": "Longest increasing run",
  "type": "Sliding window",
  "difficulty": "Easy",
  "companies": [],
  "text": "Longest increasing run.\nOne line of space-separated integers (at least one).\nOutput: Longest strictly increasing contiguous run length",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest increasing run.",
   "Reset when the order breaks."
  ],
  "solution": "Reset when the order breaks.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nbest=cur=1\nfor i in range(1,n):\n cur=cur+1 if a[i]>a[i-1] else 1\n best=max(best,cur)\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "3"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "3"
   ]
  ]
 },
 {
  "id": "L10-06",
  "level": 10,
  "title": "Longest run of nonzero values",
  "type": "Sliding window",
  "difficulty": "Easy",
  "companies": [],
  "text": "Longest run of nonzero values.\nOne line of space-separated integers (at least one).\nOutput: Longest contiguous nonzero run length",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest run of nonzero values.",
   "Reset at zero."
  ],
  "solution": "Reset at zero.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nbest=cur=0\nfor x in a:\n cur=cur+1 if x!=0 else 0\n best=max(best,cur)\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L10-07",
  "level": 10,
  "title": "Shortest prefix with positive sum",
  "type": "Sliding window",
  "difficulty": "Easy",
  "companies": [],
  "text": "Shortest prefix with positive sum.\nOne line of space-separated integers (at least one).\nOutput: Length of shortest positive-sum prefix or -1",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: shortest prefix with positive sum.",
   "Scan prefix sums until positive."
  ],
  "solution": "Scan prefix sums until positive.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ntotal=0; ans=-1\nfor i,x in enumerate(a,1):\n total+=x\n if total>0: ans=i; break\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "-1"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "-1"
   ],
   [
    "-3 -3 0 2 2\n",
    "-1"
   ]
  ]
 },
 {
  "id": "L10-08",
  "level": 10,
  "title": "Maximum subarray sum",
  "type": "Sliding window",
  "difficulty": "Easy",
  "companies": [],
  "text": "Maximum subarray sum.\nOne line of space-separated integers (at least one).\nOutput: Maximum nonempty contiguous subarray sum",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum subarray sum.",
   "Kadane\u2019s algorithm tracks best ending here."
  ],
  "solution": "Kadane\u2019s algorithm tracks best ending here.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ncur=best=a[0]\nfor x in a[1:]:\n cur=max(x,cur+x); best=max(best,cur)\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "14"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "4"
   ]
  ]
 },
 {
  "id": "L11-01",
  "level": 11,
  "title": "Recursive sum",
  "type": "Recursion",
  "difficulty": "Medium",
  "companies": [],
  "text": "Recursive sum.\nOne line of space-separated integers (at least one).\nOutput: Sum of values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: recursive sum.",
   "Base case is an empty suffix."
  ],
  "solution": "Base case is an empty suffix.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ndef f(i): return 0 if i==n else a[i]+f(i+1)\nprint(f(0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "14"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-2"
   ]
  ]
 },
 {
  "id": "L11-02",
  "level": 11,
  "title": "Recursive maximum",
  "type": "Recursion",
  "difficulty": "Medium",
  "companies": [],
  "text": "Recursive maximum.\nOne line of space-separated integers (at least one).\nOutput: Maximum value",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: recursive maximum.",
   "Compare current value with suffix maximum."
  ],
  "solution": "Compare current value with suffix maximum.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ndef f(i): return a[i] if i==n-1 else max(a[i],f(i+1))\nprint(f(0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L11-03",
  "level": 11,
  "title": "Recursive reverse",
  "type": "Recursion",
  "difficulty": "Medium",
  "companies": [],
  "text": "Recursive reverse.\nOne line of space-separated integers (at least one).\nOutput: Reversed values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: recursive reverse.",
   "Reduce the index until negative."
  ],
  "solution": "Reduce the index until negative.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ndef f(i): return [] if i<0 else [a[i]]+f(i-1)\nprint(*f(n-1))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5 1 4 1 3"
   ],
   [
    "-2 0 2 -2\n",
    "-2 2 0 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2 2 0 -3 -3"
   ]
  ]
 },
 {
  "id": "L11-04",
  "level": 11,
  "title": "Recursive palindrome",
  "type": "Recursion",
  "difficulty": "Medium",
  "companies": [],
  "text": "Recursive palindrome.\nOne line of space-separated integers (at least one).\nOutput: 1 if palindrome else 0",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: recursive palindrome.",
   "Compare both ends recursively."
  ],
  "solution": "Compare both ends recursively.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ndef f(l,r): return l>=r or (a[l]==a[r] and f(l+1,r-1))\nprint(int(f(0,n-1)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L11-05",
  "level": 11,
  "title": "Recursive count zeros",
  "type": "Recursion",
  "difficulty": "Medium",
  "companies": [],
  "text": "Recursive count zeros.\nOne line of space-separated integers (at least one).\nOutput: Number of zeros",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: recursive count zeros.",
   "Count current zero plus the suffix."
  ],
  "solution": "Count current zero plus the suffix.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ndef f(i): return 0 if i==n else (a[i]==0)+f(i+1)\nprint(f(0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L11-06",
  "level": 11,
  "title": "Recursive sorted check",
  "type": "Recursion",
  "difficulty": "Medium",
  "companies": [],
  "text": "Recursive sorted check.\nOne line of space-separated integers (at least one).\nOutput: 1 if nondecreasing else 0",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: recursive sorted check.",
   "Check neighboring elements."
  ],
  "solution": "Check neighboring elements.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ndef f(i): return i>=n-1 or (a[i]<=a[i+1] and f(i+1))\nprint(int(f(0)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L11-07",
  "level": 11,
  "title": "Recursive product",
  "type": "Recursion",
  "difficulty": "Medium",
  "companies": [],
  "text": "Recursive product.\nOne line of space-separated integers (at least one).\nOutput: Product of values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: recursive product.",
   "Use multiplicative identity at the base case."
  ],
  "solution": "Use multiplicative identity at the base case.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ndef f(i): return 1 if i==n else a[i]*f(i+1)\nprint(f(0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "60"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L11-08",
  "level": 11,
  "title": "Recursive first negative",
  "type": "Recursion",
  "difficulty": "Medium",
  "companies": [],
  "text": "Recursive first negative.\nOne line of space-separated integers (at least one).\nOutput: First negative index or -1",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: recursive first negative.",
   "Return the first matching position."
  ],
  "solution": "Return the first matching position.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ndef f(i): return -1 if i==n else i if a[i]<0 else f(i+1)\nprint(f(0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "-1"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "-1"
   ],
   [
    "0\n",
    "-1"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L12-01",
  "level": 12,
  "title": "Build and traverse list",
  "type": "Linked lists",
  "difficulty": "Medium",
  "companies": [],
  "text": "Build and traverse list.\nOne line of space-separated integers (at least one).\nOutput: Values in linked-list order",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: build and traverse list.",
   "Build nodes from the end and traverse."
  ],
  "solution": "Build nodes from the end and traverse.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nclass Node:\n def __init__(self,v): self.v=v; self.next=None\nhead=None\nfor x in reversed(a):\n p=Node(x); p.next=head; head=p\nout=[]\nwhile head: out.append(head.v); head=head.next\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 4 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 0 2 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2 2"
   ]
  ]
 },
 {
  "id": "L12-02",
  "level": 12,
  "title": "Reverse linked list",
  "type": "Linked lists",
  "difficulty": "Medium",
  "companies": [],
  "text": "Reverse linked list.\nOne line of space-separated integers (at least one).\nOutput: Reversed list values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: reverse linked list.",
   "Reverse each next pointer."
  ],
  "solution": "Reverse each next pointer.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nclass Node:\n def __init__(self,v): self.v=v; self.next=None\nhead=None\nfor x in reversed(a):\n p=Node(x); p.next=head; head=p\nprev=None\nwhile head:\n nxt=head.next; head.next=prev; prev=head; head=nxt\nout=[]\nwhile prev: out.append(prev.v); prev=prev.next\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5 1 4 1 3"
   ],
   [
    "-2 0 2 -2\n",
    "-2 2 0 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2 2 0 -3 -3"
   ]
  ]
 },
 {
  "id": "L12-03",
  "level": 12,
  "title": "Remove first node",
  "type": "Linked lists",
  "difficulty": "Medium",
  "companies": [],
  "text": "Remove first node.\nOne line of space-separated integers (at least one).\nOutput: Values after deleting the head",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: remove first node.",
   "Move head to its next node (input represents a linked list)."
  ],
  "solution": "Move head to its next node (input represents a linked list).",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*a[1:])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 4 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "0 2 -2"
   ],
   [
    "7\n",
    ""
   ],
   [
    "0\n",
    ""
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 0 2 2"
   ]
  ]
 },
 {
  "id": "L12-04",
  "level": 12,
  "title": "Remove last node",
  "type": "Linked lists",
  "difficulty": "Medium",
  "companies": [],
  "text": "Remove last node.\nOne line of space-separated integers (at least one).\nOutput: Values after deleting the tail",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: remove last node.",
   "Find the penultimate node (input represents a linked list)."
  ],
  "solution": "Find the penultimate node (input represents a linked list).",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*a[:-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 4 1"
   ],
   [
    "-2 0 2 -2\n",
    "-2 0 2"
   ],
   [
    "7\n",
    ""
   ],
   [
    "0\n",
    ""
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2"
   ]
  ]
 },
 {
  "id": "L12-05",
  "level": 12,
  "title": "Middle node",
  "type": "Linked lists",
  "difficulty": "Medium",
  "companies": [],
  "text": "Middle node.\nOne line of space-separated integers (at least one).\nOutput: Middle value, second middle for even length",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: middle node.",
   "Use slow and fast pointers."
  ],
  "solution": "Use slow and fast pointers.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(a[n//2])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L12-06",
  "level": 12,
  "title": "Remove consecutive duplicates",
  "type": "Linked lists",
  "difficulty": "Medium",
  "companies": [],
  "text": "Remove consecutive duplicates.\nOne line of space-separated integers (at least one).\nOutput: Values after collapsing adjacent duplicates",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: remove consecutive duplicates.",
   "Compare each node with its predecessor."
  ],
  "solution": "Compare each node with its predecessor.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(*(x for i,x in enumerate(a) if i==0 or x!=a[i-1]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 4 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 0 2 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 0 2"
   ]
  ]
 },
 {
  "id": "L12-07",
  "level": 12,
  "title": "List length",
  "type": "Linked lists",
  "difficulty": "Medium",
  "companies": [],
  "text": "List length.\nOne line of space-separated integers (at least one).\nOutput: Number of nodes",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: list length.",
   "Traverse and count nodes."
  ],
  "solution": "Traverse and count nodes.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(n)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "4"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "5"
   ]
  ]
 },
 {
  "id": "L12-08",
  "level": 12,
  "title": "Swap adjacent nodes",
  "type": "Linked lists",
  "difficulty": "Medium",
  "companies": [],
  "text": "Swap adjacent nodes.\nOne line of space-separated integers (at least one).\nOutput: Values after swapping adjacent pairs",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: swap adjacent nodes.",
   "Reconnect each pair while preserving an unpaired tail."
  ],
  "solution": "Reconnect each pair while preserving an unpaired tail.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=a[:];\nfor i in range(0,n-1,2): b[i],b[i+1]=b[i+1],b[i]\nprint(*b)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 3 1 4 5"
   ],
   [
    "-2 0 2 -2\n",
    "0 -2 -2 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 2 0 2"
   ]
  ]
 },
 {
  "id": "L13-01",
  "level": 13,
  "title": "Reverse using a stack",
  "type": "Stacks",
  "difficulty": "Medium",
  "companies": [],
  "text": "Reverse using a stack.\nOne line of space-separated integers (at least one).\nOutput: Values popped in order",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: reverse using a stack.",
   "Last in is first out."
  ],
  "solution": "Last in is first out.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nst=[]\nfor x in a: st.append(x)\nout=[]\nwhile st: out.append(st.pop())\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5 1 4 1 3"
   ],
   [
    "-2 0 2 -2\n",
    "-2 2 0 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2 2 0 -3 -3"
   ]
  ]
 },
 {
  "id": "L13-02",
  "level": 13,
  "title": "Balanced push pop",
  "type": "Stacks",
  "difficulty": "Medium",
  "companies": [],
  "text": "Balanced push pop.\nOne line of space-separated integers (at least one).\nOutput: Final stack size and underflow count",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: balanced push pop.",
   "Positive values push, zero pops, negative values are ignored."
  ],
  "solution": "Positive values push, zero pops, negative values are ignored.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nst=[]; bad=0\nfor x in a:\n if x>0: st.append(x)\n elif x==0:\n  if st: st.pop()\n  else: bad+=1\nprint(len(st),bad)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5 0"
   ],
   [
    "-2 0 2 -2\n",
    "1 1"
   ],
   [
    "7\n",
    "1 0"
   ],
   [
    "0\n",
    "0 1"
   ],
   [
    "-3 -3 0 2 2\n",
    "2 1"
   ]
  ]
 },
 {
  "id": "L13-03",
  "level": 13,
  "title": "Next greater element",
  "type": "Stacks",
  "difficulty": "Medium",
  "companies": [],
  "text": "Next greater element.\nOne line of space-separated integers (at least one).\nOutput: Next strictly greater value to the right or -1",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: next greater element.",
   "Keep unresolved indices on a stack."
  ],
  "solution": "Keep unresolved indices on a stack.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nout=[-1]*n; st=[]\nfor i,x in enumerate(a):\n while st and a[st[-1]]<x: out[st.pop()]=x\n st.append(i)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4 4 5 5 -1"
   ],
   [
    "-2 0 2 -2\n",
    "0 2 -1 -1"
   ],
   [
    "7\n",
    "-1"
   ],
   [
    "0\n",
    "-1"
   ],
   [
    "-3 -3 0 2 2\n",
    "0 0 2 -1 -1"
   ]
  ]
 },
 {
  "id": "L13-04",
  "level": 13,
  "title": "Previous smaller element",
  "type": "Stacks",
  "difficulty": "Medium",
  "companies": [],
  "text": "Previous smaller element.\nOne line of space-separated integers (at least one).\nOutput: Previous strictly smaller value or -1 for each element",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: previous smaller element.",
   "Pop values that cannot be the answer."
  ],
  "solution": "Pop values that cannot be the answer.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nout=[]; st=[]\nfor x in a:\n while st and st[-1]>=x: st.pop()\n out.append(st[-1] if st else -1); st.append(x)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "-1 -1 1 -1 1"
   ],
   [
    "-2 0 2 -2\n",
    "-1 -2 0 -1"
   ],
   [
    "7\n",
    "-1"
   ],
   [
    "0\n",
    "-1"
   ],
   [
    "-3 -3 0 2 2\n",
    "-1 -1 -3 0 0"
   ]
  ]
 },
 {
  "id": "L13-05",
  "level": 13,
  "title": "Stock span",
  "type": "Stacks",
  "difficulty": "Medium",
  "companies": [],
  "text": "Stock span.\nOne line of space-separated integers (at least one).\nOutput: Consecutive values ending here that are at most current, including current",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: stock span.",
   "Keep previous greater indices."
  ],
  "solution": "Keep previous greater indices.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nout=[]; st=[]\nfor i,x in enumerate(a):\n while st and a[st[-1]]<=x: st.pop()\n out.append(i-(st[-1] if st else -1)); st.append(i)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 1 3 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "1 2 3 1"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1 2 3 4 5"
   ]
  ]
 },
 {
  "id": "L13-06",
  "level": 13,
  "title": "Postfix evaluation",
  "type": "Stacks",
  "difficulty": "Medium",
  "companies": [],
  "text": "Postfix evaluation.\nOne line of space-separated integers (at least one).\nOutput: Sum of input integers using a stack",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: postfix evaluation.",
   "Push values then pop and accumulate."
  ],
  "solution": "Push values then pop and accumulate.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nst=[]\nfor x in a: st.append(x)\nprint(sum(st))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "14"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-2"
   ]
  ]
 },
 {
  "id": "L13-07",
  "level": 13,
  "title": "Remove adjacent equal values",
  "type": "Stacks",
  "difficulty": "Medium",
  "companies": [],
  "text": "Remove adjacent equal values.\nOne line of space-separated integers (at least one).\nOutput: Remaining values after repeatedly removing adjacent equal pairs",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: remove adjacent equal values.",
   "Use the stack top to cancel pairs."
  ],
  "solution": "Use the stack top to cancel pairs.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nst=[]\nfor x in a:\n if st and st[-1]==x: st.pop()\n else: st.append(x)\nprint(*st)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 4 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 0 2 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L13-08",
  "level": 13,
  "title": "Maximum stack depth",
  "type": "Stacks",
  "difficulty": "Medium",
  "companies": [],
  "text": "Maximum stack depth.\nOne line of space-separated integers (at least one).\nOutput: Maximum stack size when positives push, zero pops if possible, negatives ignored",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum stack depth.",
   "Track the peak size."
  ],
  "solution": "Track the peak size.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nst=[]; best=0\nfor x in a:\n if x>0: st.append(x)\n elif x==0 and st: st.pop()\n best=max(best,len(st))\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L14-01",
  "level": 14,
  "title": "FIFO output",
  "type": "Queues and deques",
  "difficulty": "Medium",
  "companies": [],
  "text": "FIFO output.\nOne line of space-separated integers (at least one).\nOutput: Values dequeued in order",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: fifo output.",
   "Remove from the front."
  ],
  "solution": "Remove from the front.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import deque\nq=deque(a); out=[]\nwhile q: out.append(q.popleft())\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 4 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 0 2 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2 2"
   ]
  ]
 },
 {
  "id": "L14-02",
  "level": 14,
  "title": "Reverse first half",
  "type": "Queues and deques",
  "difficulty": "Medium",
  "companies": [],
  "text": "Reverse first half.\nOne line of space-separated integers (at least one).\nOutput: First floor(n/2) values reversed, rest unchanged",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: reverse first half.",
   "Use a stack for the first half."
  ],
  "solution": "Use a stack for the first half.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nk=n//2\nprint(*(a[:k][::-1]+a[k:]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 3 4 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "0 -2 2 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2 2"
   ]
  ]
 },
 {
  "id": "L14-03",
  "level": 14,
  "title": "Circular rotation",
  "type": "Queues and deques",
  "difficulty": "Medium",
  "companies": [],
  "text": "Circular rotation.\nOne line of space-separated integers (at least one).\nOutput: Values rotated left once",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: circular rotation.",
   "Move the front to the back."
  ],
  "solution": "Move the front to the back.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import deque\nq=deque(a); q.rotate(-1)\nprint(*q)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 4 1 5 3"
   ],
   [
    "-2 0 2 -2\n",
    "0 2 -2 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 0 2 2 -3"
   ]
  ]
 },
 {
  "id": "L14-04",
  "level": 14,
  "title": "Queue front and rear",
  "type": "Queues and deques",
  "difficulty": "Medium",
  "companies": [],
  "text": "Queue front and rear.\nOne line of space-separated integers (at least one).\nOutput: First and last values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: queue front and rear.",
   "A queue exposes both ends."
  ],
  "solution": "A queue exposes both ends.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(a[0],a[-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 -2"
   ],
   [
    "7\n",
    "7 7"
   ],
   [
    "0\n",
    "0 0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 2"
   ]
  ]
 },
 {
  "id": "L14-05",
  "level": 14,
  "title": "Interleave halves",
  "type": "Queues and deques",
  "difficulty": "Medium",
  "companies": [],
  "text": "Interleave halves.\nOne line of space-separated integers (at least one).\nOutput: Interleave first ceil(n/2) and remaining half",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: interleave halves.",
   "Alternate between the two halves."
  ],
  "solution": "Alternate between the two halves.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nk=(n+1)//2; out=[]\nfor i in range(k):\n out.append(a[i])\n if i+k<n: out.append(a[i+k])\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 1 5 4"
   ],
   [
    "-2 0 2 -2\n",
    "-2 2 0 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 2 -3 2 0"
   ]
  ]
 },
 {
  "id": "L14-06",
  "level": 14,
  "title": "Window maximum",
  "type": "Queues and deques",
  "difficulty": "Medium",
  "companies": [],
  "text": "Window maximum.\nOne line of space-separated integers (at least one).\nOutput: Maximum of each length-3 window or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: window maximum.",
   "Keep decreasing candidate indices."
  ],
  "solution": "Keep decreasing candidate indices.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import deque\nq=deque(); out=[]; k=3\nfor i,x in enumerate(a):\n while q and q[0]<=i-k: q.popleft()\n while q and a[q[-1]]<=x: q.pop()\n q.append(i)\n if i>=k-1: out.append(a[q[0]])\nprint(*out) if out else print('NONE')\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4 4 5"
   ],
   [
    "-2 0 2 -2\n",
    "2 2"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "0 2 2"
   ]
  ]
 },
 {
  "id": "L14-07",
  "level": 14,
  "title": "Window minimum",
  "type": "Queues and deques",
  "difficulty": "Medium",
  "companies": [],
  "text": "Window minimum.\nOne line of space-separated integers (at least one).\nOutput: Minimum of each length-3 window or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: window minimum.",
   "Keep increasing candidate indices."
  ],
  "solution": "Keep increasing candidate indices.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import deque\nq=deque(); out=[]; k=3\nfor i,x in enumerate(a):\n while q and q[0]<=i-k: q.popleft()\n while q and a[q[-1]]>=x: q.pop()\n q.append(i)\n if i>=k-1: out.append(a[q[0]])\nprint(*out) if out else print('NONE')\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 1 1"
   ],
   [
    "-2 0 2 -2\n",
    "-2 -2"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0"
   ]
  ]
 },
 {
  "id": "L14-08",
  "level": 14,
  "title": "Round robin queue",
  "type": "Queues and deques",
  "difficulty": "Medium",
  "companies": [],
  "text": "Round robin queue.\nOne line of space-separated integers (at least one).\nOutput: Round-robin processing order: output front x, requeue x-1 only if x>1",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: round robin queue.",
   "Treat each value as a job with that many remaining turns (nonpositive jobs run once)."
  ],
  "solution": "Treat each value as a job with that many remaining turns (nonpositive jobs run once).",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import deque\nq=deque(a); out=[]\nwhile q:\n x=q.popleft(); out.append(x)\n if x>1: q.append(x-1)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 1 4 1 5 2 3 4 1 2 3 1 2 1"
   ],
   [
    "-2 0 2 -2\n",
    "-2 0 2 -2 1"
   ],
   [
    "7\n",
    "7 6 5 4 3 2 1"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2 2 1 1"
   ]
  ]
 },
 {
  "id": "L15-01",
  "level": 15,
  "title": "Integer square root of length",
  "type": "Binary search on answer",
  "difficulty": "Medium",
  "companies": [],
  "text": "Integer square root of length.\nOne line of space-separated integers (at least one).\nOutput: Floor square root of number of elements",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: integer square root of length.",
   "Binary search the largest x with x*x at most n."
  ],
  "solution": "Binary search the largest x with x*x at most n.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport math\nprint(math.isqrt(n))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L15-02",
  "level": 15,
  "title": "Minimum eating speed",
  "type": "Binary search on answer",
  "difficulty": "Medium",
  "companies": [],
  "text": "Minimum eating speed.\nOne line of space-separated integers (at least one).\nOutput: Minimum positive speed to process absolute workloads in n+3 hours, one workload per hour chunk",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum eating speed.",
   "Binary search speed using ceiling division."
  ],
  "solution": "Binary search speed using ceiling division.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport math\nb=[abs(x) for x in a]; h=n+3; l=1; r=max(1,max(b))\nwhile l<r:\n m=(l+r)//2\n if sum((x+m-1)//m for x in b)<=h: r=m\n else: l=m+1\nprint(l)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "2"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L15-03",
  "level": 15,
  "title": "Minimum capacity two days",
  "type": "Binary search on answer",
  "difficulty": "Medium",
  "companies": [],
  "text": "Minimum capacity two days.\nOne line of space-separated integers (at least one).\nOutput: Minimum capacity to ship absolute weights in order in at most two days",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum capacity two days.",
   "Check feasibility greedily."
  ],
  "solution": "Check feasibility greedily.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=[abs(x) for x in a]; l=max(b); r=sum(b)\nwhile l<r:\n m=(l+r)//2; days=1; load=0\n for x in b:\n  if load+x>m: days+=1; load=0\n  load+=x\n if days<=2: r=m\n else: l=m+1\nprint(l)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "8"
   ],
   [
    "-2 0 2 -2\n",
    "4"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "6"
   ]
  ]
 },
 {
  "id": "L15-04",
  "level": 15,
  "title": "Minimum max group sum",
  "type": "Binary search on answer",
  "difficulty": "Medium",
  "companies": [],
  "text": "Minimum max group sum.\nOne line of space-separated integers (at least one).\nOutput: Minimum largest sum when splitting absolute values into at most three contiguous groups",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum max group sum.",
   "Binary search the allowed maximum."
  ],
  "solution": "Binary search the allowed maximum.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=[abs(x) for x in a]; l=max(b); r=sum(b)\nwhile l<r:\n m=(l+r)//2; groups=1; total=0\n for x in b:\n  if total+x>m: groups+=1; total=0\n  total+=x\n if groups<=3: r=m\n else: l=m+1\nprint(l)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "4"
   ]
  ]
 },
 {
  "id": "L15-05",
  "level": 15,
  "title": "Minimum pair distance",
  "type": "Binary search on answer",
  "difficulty": "Medium",
  "companies": [],
  "text": "Minimum pair distance.\nOne line of space-separated integers (at least one).\nOutput: Smallest absolute difference between distinct indices or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum pair distance.",
   "Sort and inspect neighbors."
  ],
  "solution": "Sort and inspect neighbors.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(a)\nif n<2: print('NONE')\nelse: print(min(b[i+1]-b[i] for i in range(n-1)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L15-06",
  "level": 15,
  "title": "Maximum feasible spacing",
  "type": "Binary search on answer",
  "difficulty": "Medium",
  "companies": [],
  "text": "Maximum feasible spacing.\nOne line of space-separated integers (at least one).\nOutput: Largest minimum spacing when choosing min(3,n) positions from values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum feasible spacing.",
   "Greedily place positions for each candidate spacing."
  ],
  "solution": "Greedily place positions for each candidate spacing.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(a); l=0; r=b[-1]-b[0]\nwhile l<r:\n m=(l+r+1)//2; count=1; last=b[0]\n for x in b[1:]:\n  if x-last>=m: count+=1; last=x\n if count>=min(3,n): l=m\n else: r=m-1\nprint(l)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L15-07",
  "level": 15,
  "title": "First true threshold",
  "type": "Binary search on answer",
  "difficulty": "Medium",
  "companies": [],
  "text": "First true threshold.\nOne line of space-separated integers (at least one).\nOutput: Smallest integer at least ceil(n/2) input values are at most",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: first true threshold.",
   "Binary search a monotone count."
  ],
  "solution": "Binary search a monotone count.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nl=min(a); r=max(a)\nwhile l<r:\n m=(l+r)//2\n if sum(x<=m for x in a)>= (n+1)//2: r=m\n else: l=m+1\nprint(l)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L15-08",
  "level": 15,
  "title": "Minimum max distance to center",
  "type": "Binary search on answer",
  "difficulty": "Medium",
  "companies": [],
  "text": "Minimum max distance to center.\nOne line of space-separated integers (at least one).\nOutput: Minimum maximum distance from an integer center to all values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum max distance to center.",
   "Balance distances to the extremes."
  ],
  "solution": "Balance distances to the extremes.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nl=min(a); r=max(a)\nwhile l<r:\n m=(l+r)//2\n if m-min(a)>=max(a)-m: r=m\n else: l=m+1\nprint(max(l-min(a),max(a)-l))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "3"
   ]
  ]
 },
 {
  "id": "L16-01",
  "level": 16,
  "title": "Tree height",
  "type": "Binary trees and rooted trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "Tree height.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Height in edges",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: tree height.",
   "Track depth from the root."
  ],
  "solution": "Track depth from the root.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nprint(max(depth))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "2"
   ],
   [
    "3\n0 1\n1 2\n",
    "2"
   ],
   [
    "1\n",
    "0"
   ]
  ]
 },
 {
  "id": "L16-02",
  "level": 16,
  "title": "Tree size",
  "type": "Binary trees and rooted trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "Tree size.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Number of vertices",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: tree size.",
   "Traverse all nodes."
  ],
  "solution": "Traverse all nodes.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nprint(len(order))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "5"
   ],
   [
    "3\n0 1\n1 2\n",
    "3"
   ],
   [
    "1\n",
    "1"
   ]
  ]
 },
 {
  "id": "L16-03",
  "level": 16,
  "title": "Leaf count",
  "type": "Binary trees and rooted trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "Leaf count.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Number of rooted leaves",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: leaf count.",
   "A leaf has no children."
  ],
  "solution": "A leaf has no children.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nprint(sum(not any(par[v]==u for v in g[u]) for u in range(n)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "3"
   ],
   [
    "3\n0 1\n1 2\n",
    "1"
   ],
   [
    "1\n",
    "1"
   ]
  ]
 },
 {
  "id": "L16-04",
  "level": 16,
  "title": "Level widths",
  "type": "Binary trees and rooted trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "Level widths.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Number of nodes at each depth",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: level widths.",
   "Count depths."
  ],
  "solution": "Count depths.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nfrom collections import Counter\nc=Counter(depth)\nprint(*(c[i] for i in range(max(depth)+1)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "1 2 2"
   ],
   [
    "3\n0 1\n1 2\n",
    "1 1 1"
   ],
   [
    "1\n",
    "1"
   ]
  ]
 },
 {
  "id": "L16-05",
  "level": 16,
  "title": "Subtree sizes",
  "type": "Binary trees and rooted trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "Subtree sizes.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Subtree sizes in vertex order",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: subtree sizes.",
   "Accumulate child sizes bottom-up."
  ],
  "solution": "Accumulate child sizes bottom-up.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nsz=[1]*n\nfor u in reversed(order[1:]): sz[par[u]]+=sz[u]\nprint(*sz)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "5 3 1 1 1"
   ],
   [
    "3\n0 1\n1 2\n",
    "3 2 1"
   ],
   [
    "1\n",
    "1"
   ]
  ]
 },
 {
  "id": "L16-06",
  "level": 16,
  "title": "Sum of depths",
  "type": "Binary trees and rooted trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "Sum of depths.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Sum of distances from root",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: sum of depths.",
   "Traverse with depths."
  ],
  "solution": "Traverse with depths.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nprint(sum(depth))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "6"
   ],
   [
    "3\n0 1\n1 2\n",
    "3"
   ],
   [
    "1\n",
    "0"
   ]
  ]
 },
 {
  "id": "L16-07",
  "level": 16,
  "title": "Root children",
  "type": "Binary trees and rooted trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "Root children.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Number of children of root",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: root children.",
   "All root neighbors are children."
  ],
  "solution": "All root neighbors are children.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nprint(len(g[0]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "2"
   ],
   [
    "3\n0 1\n1 2\n",
    "1"
   ],
   [
    "1\n",
    "0"
   ]
  ]
 },
 {
  "id": "L16-08",
  "level": 16,
  "title": "Deepest vertex",
  "type": "Binary trees and rooted trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "Deepest vertex.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Deepest vertex, smallest ID on ties",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: deepest vertex.",
   "Compare depths."
  ],
  "solution": "Compare depths.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nprint(min(range(n),key=lambda u:(-depth[u],u)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "3"
   ],
   [
    "3\n0 1\n1 2\n",
    "2"
   ],
   [
    "1\n",
    "0"
   ]
  ]
 },
 {
  "id": "L17-01",
  "level": 17,
  "title": "Build BST inorder",
  "type": "Binary search trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "Build BST inorder.\nOne line of space-separated integers (at least one).\nOutput: Inorder traversal of BST, duplicates go right",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: build bst inorder.",
   "Insert values then traverse left-root-right."
  ],
  "solution": "Insert values then traverse left-root-right.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nclass Node:\n def __init__(self,x): self.x=x; self.l=None; self.r=None\ndef ins(t,x):\n if not t: return Node(x)\n if x<t.x: t.l=ins(t.l,x)\n else: t.r=ins(t.r,x)\n return t\ndef walk(t): return walk(t.l)+[t.x]+walk(t.r) if t else []\nt=None\nfor x in a: t=ins(t,x)\nprint(*walk(t))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 1 3 4 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 -2 0 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2 2"
   ]
  ]
 },
 {
  "id": "L17-02",
  "level": 17,
  "title": "BST minimum",
  "type": "Binary search trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "BST minimum.\nOne line of space-separated integers (at least one).\nOutput: Minimum BST key",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bst minimum.",
   "Follow left children until none."
  ],
  "solution": "Follow left children until none.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(a); print(b[0])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3"
   ]
  ]
 },
 {
  "id": "L17-03",
  "level": 17,
  "title": "BST maximum",
  "type": "Binary search trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "BST maximum.\nOne line of space-separated integers (at least one).\nOutput: Maximum BST key",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bst maximum.",
   "Follow right children until none."
  ],
  "solution": "Follow right children until none.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(a); print(b[-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L17-04",
  "level": 17,
  "title": "BST search for zero",
  "type": "Binary search trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "BST search for zero.\nOne line of space-separated integers (at least one).\nOutput: 1 if zero is a key else 0",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bst search for zero.",
   "Compare with the root and choose a branch."
  ],
  "solution": "Compare with the root and choose a branch.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(int(0 in a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L17-05",
  "level": 17,
  "title": "BST kth smallest",
  "type": "Binary search trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "BST kth smallest.\nOne line of space-separated integers (at least one).\nOutput: Lower median key in inorder traversal",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bst kth smallest.",
   "Inorder visits keys in sorted order."
  ],
  "solution": "Inorder visits keys in sorted order.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sorted(a)[(n-1)//2])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L17-06",
  "level": 17,
  "title": "BST predecessor of zero",
  "type": "Binary search trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "BST predecessor of zero.\nOne line of space-separated integers (at least one).\nOutput: Largest key below zero or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bst predecessor of zero.",
   "Move right when a key is below the target."
  ],
  "solution": "Move right when a key is below the target.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(max((x for x in a if x<0),default='NONE'))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "NONE"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3"
   ]
  ]
 },
 {
  "id": "L17-07",
  "level": 17,
  "title": "BST successor of zero",
  "type": "Binary search trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "BST successor of zero.\nOne line of space-separated integers (at least one).\nOutput: Smallest key above zero or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bst successor of zero.",
   "Move left when a key exceeds the target."
  ],
  "solution": "Move left when a key exceeds the target.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(min((x for x in a if x>0),default='NONE'))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L17-08",
  "level": 17,
  "title": "BST count below root",
  "type": "Binary search trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "BST count below root.\nOne line of space-separated integers (at least one).\nOutput: Number of keys in left subtree after inserting in input order, duplicates go right",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bst count below root.",
   "Compare every key to the root."
  ],
  "solution": "Compare every key to the root.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(x<a[0] for x in a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L18-01",
  "level": 18,
  "title": "Repeated minimum extraction",
  "type": "Heaps and priority queues",
  "difficulty": "Medium",
  "companies": [],
  "text": "Repeated minimum extraction.\nOne line of space-separated integers (at least one).\nOutput: Values extracted from min-heap",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: repeated minimum extraction.",
   "Heapify then pop."
  ],
  "solution": "Heapify then pop.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport heapq\nh=a[:]; heapq.heapify(h); out=[]\nwhile h: out.append(heapq.heappop(h))\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 1 3 4 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 -2 0 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2 2"
   ]
  ]
 },
 {
  "id": "L18-02",
  "level": 18,
  "title": "Repeated maximum extraction",
  "type": "Heaps and priority queues",
  "difficulty": "Medium",
  "companies": [],
  "text": "Repeated maximum extraction.\nOne line of space-separated integers (at least one).\nOutput: Values extracted largest first",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: repeated maximum extraction.",
   "Negate keys in a min-heap."
  ],
  "solution": "Negate keys in a min-heap.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport heapq\nh=[-x for x in a]; heapq.heapify(h); out=[]\nwhile h: out.append(-heapq.heappop(h))\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5 4 3 1 1"
   ],
   [
    "-2 0 2 -2\n",
    "2 0 -2 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2 2 0 -3 -3"
   ]
  ]
 },
 {
  "id": "L18-03",
  "level": 18,
  "title": "K largest values",
  "type": "Heaps and priority queues",
  "difficulty": "Medium",
  "companies": [],
  "text": "K largest values.\nOne line of space-separated integers (at least one).\nOutput: Up to three largest values descending",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: k largest values.",
   "Maintain a size-three heap."
  ],
  "solution": "Maintain a size-three heap.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport heapq\nprint(*heapq.nlargest(min(3,n),a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5 4 3"
   ],
   [
    "-2 0 2 -2\n",
    "2 0 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2 2 0"
   ]
  ]
 },
 {
  "id": "L18-04",
  "level": 18,
  "title": "K smallest values",
  "type": "Heaps and priority queues",
  "difficulty": "Medium",
  "companies": [],
  "text": "K smallest values.\nOne line of space-separated integers (at least one).\nOutput: Up to three smallest values ascending",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: k smallest values.",
   "Maintain a size-three heap."
  ],
  "solution": "Maintain a size-three heap.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport heapq\nprint(*heapq.nsmallest(min(3,n),a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 1 3"
   ],
   [
    "-2 0 2 -2\n",
    "-2 -2 0"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0"
   ]
  ]
 },
 {
  "id": "L18-05",
  "level": 18,
  "title": "Connect ropes cost",
  "type": "Heaps and priority queues",
  "difficulty": "Medium",
  "companies": [],
  "text": "Connect ropes cost.\nOne line of space-separated integers (at least one).\nOutput: Minimum cost to merge absolute lengths, cost per merge is combined length",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: connect ropes cost.",
   "Merge two shortest first."
  ],
  "solution": "Merge two shortest first.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport heapq\nh=[abs(x) for x in a]; heapq.heapify(h); cost=0\nwhile len(h)>1:\n x=heapq.heappop(h)+heapq.heappop(h); cost+=x; heapq.heappush(h,x)\nprint(cost)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "30"
   ],
   [
    "-2 0 2 -2\n",
    "12"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "22"
   ]
  ]
 },
 {
  "id": "L18-06",
  "level": 18,
  "title": "Kth smallest",
  "type": "Heaps and priority queues",
  "difficulty": "Medium",
  "companies": [],
  "text": "Kth smallest.\nOne line of space-separated integers (at least one).\nOutput: Value at rank ceil(n/2) in ascending order, one-based",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: kth smallest.",
   "Keep the smallest k values."
  ],
  "solution": "Keep the smallest k values.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport heapq\nprint(heapq.nsmallest((n+1)//2,a)[-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L18-07",
  "level": 18,
  "title": "Running median floor",
  "type": "Heaps and priority queues",
  "difficulty": "Medium",
  "companies": [],
  "text": "Running median floor.\nOne line of space-separated integers (at least one).\nOutput: Floor of median of each prefix",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: running median floor.",
   "Balance a lower max-heap and upper min-heap."
  ],
  "solution": "Balance a lower max-heap and upper min-heap.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport heapq\nlo=[]; hi=[]; out=[]\nfor x in a:\n heapq.heappush(lo,-x); heapq.heappush(hi,-heapq.heappop(lo))\n if len(hi)>len(lo): heapq.heappush(lo,-heapq.heappop(hi))\n out.append(-lo[0] if len(lo)>len(hi) else (-lo[0]+hi[0])//2)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 2 3 2 3"
   ],
   [
    "-2 0 2 -2\n",
    "-2 -1 0 -1"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 -3 -2 0"
   ]
  ]
 },
 {
  "id": "L18-08",
  "level": 18,
  "title": "Top three distinct",
  "type": "Heaps and priority queues",
  "difficulty": "Medium",
  "companies": [],
  "text": "Top three distinct.\nOne line of space-separated integers (at least one).\nOutput: Up to three largest distinct values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: top three distinct.",
   "Deduplicate then use a heap."
  ],
  "solution": "Deduplicate then use a heap.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport heapq\nprint(*heapq.nlargest(3,set(a)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5 4 3"
   ],
   [
    "-2 0 2 -2\n",
    "2 0 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2 0 -3"
   ]
  ]
 },
 {
  "id": "L19-01",
  "level": 19,
  "title": "Minimum coins for 1 5 10",
  "type": "Greedy algorithms",
  "difficulty": "Medium",
  "companies": [],
  "text": "Minimum coins for 1 5 10.\nOne line of space-separated integers (at least one).\nOutput: Minimum number of coins for absolute first value using 1, 5, 10",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum coins for 1 5 10.",
   "Take largest denominations first."
  ],
  "solution": "Take largest denominations first.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nv=abs(a[0]); ans=0\nfor c in [10,5,1]: ans+=v//c; v%=c\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "3"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "3"
   ]
  ]
 },
 {
  "id": "L19-02",
  "level": 19,
  "title": "Assign cookies",
  "type": "Greedy algorithms",
  "difficulty": "Medium",
  "companies": [],
  "text": "Assign cookies.\nOne line of space-separated integers (at least one).\nOutput: Maximum satisfied children: sorted absolute values split into first ceil(n/2) demands and remaining cookie sizes",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: assign cookies.",
   "Match smallest feasible cookie."
  ],
  "solution": "Match smallest feasible cookie.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(abs(x) for x in a); i=0; j=(n+1)//2; count=0\nwhile i<(n+1)//2 and j<n:\n if b[j]>=b[i]: count+=1; i+=1\n j+=1\nprint(count)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L19-03",
  "level": 19,
  "title": "Maximum nonadjacent sum",
  "type": "Greedy algorithms",
  "difficulty": "Medium",
  "companies": [],
  "text": "Maximum nonadjacent sum.\nOne line of space-separated integers (at least one).\nOutput: Maximum sum of nonadjacent elements, empty allowed",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum nonadjacent sum.",
   "Compare taking or skipping each element (DP baseline)."
  ],
  "solution": "Compare taking or skipping each element (DP baseline).",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprev=cur=0\nfor x in a: prev,cur=cur,max(cur,prev+x)\nprint(cur)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "12"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L19-04",
  "level": 19,
  "title": "Minimize largest gap after removal",
  "type": "Greedy algorithms",
  "difficulty": "Medium",
  "companies": [],
  "text": "Minimize largest gap after removal.\nOne line of space-separated integers (at least one).\nOutput: Minimum maximum adjacent gap after removing one value, 0 if fewer than two remain",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimize largest gap after removal.",
   "Try each removal as baseline."
  ],
  "solution": "Try each removal as baseline.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(a)\nif n<3: print(0)\nelse: print(min(max((b[j+1]-b[j] for j in range(n-1) if j not in (i-1,i)),default=0) if i in (0,n-1) else max(b[i+1]-b[i-1],max((b[j+1]-b[j] for j in range(n-1) if j not in (i-1,i)),default=0)) for i in range(n)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "3"
   ]
  ]
 },
 {
  "id": "L19-05",
  "level": 19,
  "title": "Minimum platforms",
  "type": "Greedy algorithms",
  "difficulty": "Medium",
  "companies": [],
  "text": "Minimum platforms.\nOne line of space-separated integers (at least one).\nOutput: Platforms needed for trains arriving at abs(value), departing 3 units later",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum platforms.",
   "Arrival at departure time needs another platform. Sweep sorted events."
  ],
  "solution": "Arrival at departure time needs another platform. Sweep sorted events.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\narr=sorted(abs(x) for x in a); dep=[x+3 for x in arr]; i=j=cur=best=0\nwhile i<n:\n if arr[i]<=dep[j]: cur+=1; best=max(best,cur); i+=1\n else: cur-=1; j+=1\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4"
   ],
   [
    "-2 0 2 -2\n",
    "4"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "5"
   ]
  ]
 },
 {
  "id": "L19-06",
  "level": 19,
  "title": "Minimum jumps to end",
  "type": "Greedy algorithms",
  "difficulty": "Medium",
  "companies": [],
  "text": "Minimum jumps to end.\nOne line of space-separated integers (at least one).\nOutput: Minimum jumps from first to last, each value gives maximum jump length abs(value), or -1",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum jumps to end.",
   "Extend the current reachable frontier."
  ],
  "solution": "Extend the current reachable frontier.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\njumps=0; end=0; far=0\nfor i in range(n-1):\n far=max(far,i+abs(a[i]))\n if i==end:\n  if far==end: jumps=-1; break\n  jumps+=1; end=far\nprint(jumps)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L19-07",
  "level": 19,
  "title": "Maximum disjoint pairs",
  "type": "Greedy algorithms",
  "difficulty": "Medium",
  "companies": [],
  "text": "Maximum disjoint pairs.\nOne line of space-separated integers (at least one).\nOutput: Maximum disjoint pairs with sum at least zero",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum disjoint pairs.",
   "Pair smallest with largest when feasible."
  ],
  "solution": "Pair smallest with largest when feasible.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(a); l=0; r=n-1; ans=0\nwhile l<r:\n if b[l]+b[r]>=0: ans+=1; r-=1\n l+=1\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L19-08",
  "level": 19,
  "title": "Assign tasks to workers",
  "type": "Greedy algorithms",
  "difficulty": "Medium",
  "companies": [],
  "text": "Assign tasks to workers.\nOne line of space-separated integers (at least one).\nOutput: Maximum tasks completed: smallest floor(n/2) absolute values are tasks, rest are worker capacities",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: assign tasks to workers.",
   "Match sorted tasks to capacities."
  ],
  "solution": "Match sorted tasks to capacities.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(abs(x) for x in a); k=n//2; i=0; j=k; ans=0\nwhile i<k and j<n:\n if b[j]>=b[i]: ans+=1; i+=1\n j+=1\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L20-01",
  "level": 20,
  "title": "All subsets",
  "type": "Backtracking",
  "difficulty": "Medium",
  "companies": [],
  "text": "All subsets.\nOne line of 1 to 15 integers, each between -10 and 10.\nOutput: Sorted sums of all subsets, including empty, counting index choices separately",
  "format": "One line of 1 to 15 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: all subsets.",
   "Choose or skip each element."
  ],
  "solution": "Choose or skip each element.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nout=[]\ndef f(i,path):\n if i==n: out.append(sum(path)); return\n f(i+1,path); f(i+1,path+[a[i]])\nf(0,[]); print(*sorted(out))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0 1 1 2 3 4 4 4 5 5 5 5 6 6 6 7 7 8 8 8 9 9 9 9 10 10 10 11 12 13 13 14"
   ],
   [
    "-2 0 2 -2\n",
    "-4 -4 -2 -2 -2 -2 -2 -2 0 0 0 0 0 0 2 2"
   ],
   [
    "7\n",
    "0 7"
   ]
  ]
 },
 {
  "id": "L20-02",
  "level": 20,
  "title": "Subset sum zero nonempty",
  "type": "Backtracking",
  "difficulty": "Medium",
  "companies": [],
  "text": "Subset sum zero nonempty.\nOne line of 1 to 15 integers, each between -10 and 10.\nOutput: 1 if nonempty subset sums to zero else 0",
  "format": "One line of 1 to 15 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: subset sum zero nonempty.",
   "Explore take and skip branches."
  ],
  "solution": "Explore take and skip branches.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ndef f(i,total,used):\n if i==n: return used and total==0\n return f(i+1,total,used) or f(i+1,total+a[i],True)\nprint(int(f(0,0,False)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "0"
   ]
  ]
 },
 {
  "id": "L20-03",
  "level": 20,
  "title": "Permutations count",
  "type": "Backtracking",
  "difficulty": "Medium",
  "companies": [],
  "text": "Permutations count.\nOne line of 1 to 15 integers, each between -10 and 10.\nOutput: Number of permutations of positions, even when values repeat",
  "format": "One line of 1 to 15 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: permutations count.",
   "Choose an unused index at each step."
  ],
  "solution": "Choose an unused index at each step.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport math\nprint(math.factorial(n))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "120"
   ],
   [
    "-2 0 2 -2\n",
    "24"
   ],
   [
    "7\n",
    "1"
   ]
  ]
 },
 {
  "id": "L20-04",
  "level": 20,
  "title": "Unique permutations count",
  "type": "Backtracking",
  "difficulty": "Medium",
  "companies": [],
  "text": "Unique permutations count.\nOne line of 1 to 15 integers, each between -10 and 10.\nOutput: Number of distinct permutations",
  "format": "One line of 1 to 15 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: unique permutations count.",
   "Divide n factorial by factorials of multiplicities."
  ],
  "solution": "Divide n factorial by factorials of multiplicities.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import Counter\nimport math\nv=math.factorial(n)\nfor c in Counter(a).values(): v//=math.factorial(c)\nprint(v)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "60"
   ],
   [
    "-2 0 2 -2\n",
    "12"
   ],
   [
    "7\n",
    "1"
   ]
  ]
 },
 {
  "id": "L20-05",
  "level": 20,
  "title": "Subset count of size two",
  "type": "Backtracking",
  "difficulty": "Medium",
  "companies": [],
  "text": "Subset count of size two.\nOne line of 1 to 15 integers, each between -10 and 10.\nOutput: Number of index subsets of size two",
  "format": "One line of 1 to 15 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: subset count of size two.",
   "Choose increasing indices."
  ],
  "solution": "Choose increasing indices.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nans=0\ndef f(i,k):\n global ans\n if k==2: ans+=1; return\n for j in range(i,n): f(j+1,k+1)\nf(0,0); print(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "10"
   ],
   [
    "-2 0 2 -2\n",
    "6"
   ],
   [
    "7\n",
    "0"
   ]
  ]
 },
 {
  "id": "L20-06",
  "level": 20,
  "title": "Subset sums distinct",
  "type": "Backtracking",
  "difficulty": "Medium",
  "companies": [],
  "text": "Subset sums distinct.\nOne line of 1 to 15 integers, each between -10 and 10.\nOutput: Number of distinct subset sums including empty",
  "format": "One line of 1 to 15 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: subset sums distinct.",
   "Extend existing sums with each value."
  ],
  "solution": "Extend existing sums with each value.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nsums={0}\nfor x in a: sums |= {v+x for v in sums}\nprint(len(sums))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "15"
   ],
   [
    "-2 0 2 -2\n",
    "4"
   ],
   [
    "7\n",
    "2"
   ]
  ]
 },
 {
  "id": "L20-07",
  "level": 20,
  "title": "Count zero-sum subsets",
  "type": "Backtracking",
  "difficulty": "Medium",
  "companies": [],
  "text": "Count zero-sum subsets.\nOne line of 1 to 15 integers, each between -10 and 10.\nOutput: Number of index subsets with sum zero, including empty",
  "format": "One line of 1 to 15 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count zero-sum subsets.",
   "Enumerate take and skip."
  ],
  "solution": "Enumerate take and skip.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nsums=[0]\nfor x in a: sums += [v+x for v in sums]\nprint(sums.count(0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "6"
   ],
   [
    "7\n",
    "1"
   ]
  ]
 },
 {
  "id": "L20-08",
  "level": 20,
  "title": "Subset closest to zero",
  "type": "Backtracking",
  "difficulty": "Medium",
  "companies": [],
  "text": "Subset closest to zero.\nOne line of 1 to 15 integers, each between -10 and 10.\nOutput: Subset sum closest to zero, smaller on ties, empty allowed",
  "format": "One line of 1 to 15 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: subset closest to zero.",
   "Explore all reachable sums."
  ],
  "solution": "Explore all reachable sums.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nsums={0}\nfor x in a: sums |= {v+x for v in sums}\nprint(min(sums,key=lambda x:(abs(x),x)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "0"
   ]
  ]
 },
 {
  "id": "L21-01",
  "level": 21,
  "title": "Vertex degrees",
  "type": "Graph fundamentals",
  "difficulty": "Medium",
  "companies": [],
  "text": "Vertex degrees.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Degrees in vertex order",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: vertex degrees.",
   "Count neighbors."
  ],
  "solution": "Count neighbors.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nprint(*(len(v) for v in g))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "2 2 2 2"
   ],
   [
    "3 1\n0 1\n",
    "1 1 0"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L21-02",
  "level": 21,
  "title": "Edge count",
  "type": "Graph fundamentals",
  "difficulty": "Medium",
  "companies": [],
  "text": "Edge count.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Number of edges",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: edge count.",
   "Each undirected edge appears twice."
  ],
  "solution": "Each undirected edge appears twice.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nprint(sum(map(len,g))//2)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "4"
   ],
   [
    "3 1\n0 1\n",
    "1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L21-03",
  "level": 21,
  "title": "Adjacency matrix",
  "type": "Graph fundamentals",
  "difficulty": "Medium",
  "companies": [],
  "text": "Adjacency matrix.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Adjacency matrix, rows in vertex order",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: adjacency matrix.",
   "Mark each edge in both directions."
  ],
  "solution": "Mark each edge in both directions.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nfor u in range(n): print(*(int(v in g[u]) for v in range(n)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "0 1 0 1\n1 0 1 0\n0 1 0 1\n1 0 1 0"
   ],
   [
    "3 1\n0 1\n",
    "0 1 0\n1 0 0\n0 0 0"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L21-04",
  "level": 21,
  "title": "Is isolated vertex present",
  "type": "Graph fundamentals",
  "difficulty": "Medium",
  "companies": [],
  "text": "Is isolated vertex present.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: 1 if any isolated vertex else 0",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: is isolated vertex present.",
   "Look for degree zero."
  ],
  "solution": "Look for degree zero.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nprint(int(any(not v for v in g)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "0"
   ],
   [
    "3 1\n0 1\n",
    "1"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L21-05",
  "level": 21,
  "title": "Maximum degree vertex",
  "type": "Graph fundamentals",
  "difficulty": "Medium",
  "companies": [],
  "text": "Maximum degree vertex.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Vertex with largest degree, smallest ID on ties",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum degree vertex.",
   "Compare degrees."
  ],
  "solution": "Compare degrees.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nprint(min(range(n),key=lambda u:(-len(g[u]),u)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "0"
   ],
   [
    "3 1\n0 1\n",
    "0"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L21-06",
  "level": 21,
  "title": "Neighbors of zero",
  "type": "Graph fundamentals",
  "difficulty": "Medium",
  "companies": [],
  "text": "Neighbors of zero.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Neighbors of vertex 0 ascending",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: neighbors of zero.",
   "Read its adjacency list."
  ],
  "solution": "Read its adjacency list.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nprint(*sorted(g[0]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "1 3"
   ],
   [
    "3 1\n0 1\n",
    "1"
   ],
   [
    "1 0\n",
    ""
   ]
  ]
 },
 {
  "id": "L21-07",
  "level": 21,
  "title": "Count degree-one vertices",
  "type": "Graph fundamentals",
  "difficulty": "Medium",
  "companies": [],
  "text": "Count degree-one vertices.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Number of vertices with degree one",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count degree-one vertices.",
   "Count adjacency list lengths."
  ],
  "solution": "Count adjacency list lengths.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nprint(sum(len(v)==1 for v in g))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "0"
   ],
   [
    "3 1\n0 1\n",
    "2"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L21-08",
  "level": 21,
  "title": "Complete graph check",
  "type": "Graph fundamentals",
  "difficulty": "Medium",
  "companies": [],
  "text": "Complete graph check.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: 1 if complete else 0",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: complete graph check.",
   "Every vertex must have n-1 neighbors."
  ],
  "solution": "Every vertex must have n-1 neighbors.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nprint(int(all(len(v)==n-1 for v in g)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "0"
   ],
   [
    "3 1\n0 1\n",
    "0"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L22-01",
  "level": 22,
  "title": "Unweighted distances",
  "type": "Breadth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Unweighted distances.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Distances from vertex 0, -1 if unreachable",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: unweighted distances.",
   "BFS visits in increasing distance."
  ],
  "solution": "BFS visits in increasing distance.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nd=[-1]*n; d[0]=0; q=[0]\nfor u in q:\n for v in sorted(g[u]):\n  if d[v]<0: d[v]=d[u]+1; q.append(v)\nprint(*d)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "0 1 2 1"
   ],
   [
    "3 1\n0 1\n",
    "0 1 -1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L22-02",
  "level": 22,
  "title": "BFS order",
  "type": "Breadth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "BFS order.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: BFS order from 0, ascending neighbors",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bfs order.",
   "Use a queue and mark on discovery."
  ],
  "solution": "Use a queue and mark on discovery.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nd=[-1]*n; d[0]=0; q=[0]\nfor u in q:\n for v in sorted(g[u]):\n  if d[v]<0: d[v]=d[u]+1; q.append(v)\nprint(*q)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "0 1 3 2"
   ],
   [
    "3 1\n0 1\n",
    "0 1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L22-03",
  "level": 22,
  "title": "Reachable count",
  "type": "Breadth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Reachable count.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Number of vertices reachable from 0",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: reachable count.",
   "Count visited vertices."
  ],
  "solution": "Count visited vertices.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nd=[-1]*n; d[0]=0; q=[0]\nfor u in q:\n for v in sorted(g[u]):\n  if d[v]<0: d[v]=d[u]+1; q.append(v)\nprint(len(q))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "4"
   ],
   [
    "3 1\n0 1\n",
    "2"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L22-04",
  "level": 22,
  "title": "Farthest reachable distance",
  "type": "Breadth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Farthest reachable distance.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Maximum distance from 0 among reachable vertices",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: farthest reachable distance.",
   "Take maximum BFS distance."
  ],
  "solution": "Take maximum BFS distance.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nd=[-1]*n; d[0]=0; q=[0]\nfor u in q:\n for v in sorted(g[u]):\n  if d[v]<0: d[v]=d[u]+1; q.append(v)\nprint(max(d))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "2"
   ],
   [
    "3 1\n0 1\n",
    "1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L22-05",
  "level": 22,
  "title": "Distance to last vertex",
  "type": "Breadth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Distance to last vertex.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Distance from 0 to n-1 or -1",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: distance to last vertex.",
   "Read the final distance."
  ],
  "solution": "Read the final distance.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nd=[-1]*n; d[0]=0; q=[0]\nfor u in q:\n for v in sorted(g[u]):\n  if d[v]<0: d[v]=d[u]+1; q.append(v)\nprint(d[-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "1"
   ],
   [
    "3 1\n0 1\n",
    "-1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L22-06",
  "level": 22,
  "title": "Even distance count",
  "type": "Breadth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Even distance count.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Number of reachable vertices at even distance",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: even distance count.",
   "Use BFS levels."
  ],
  "solution": "Use BFS levels.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nd=[-1]*n; d[0]=0; q=[0]\nfor u in q:\n for v in sorted(g[u]):\n  if d[v]<0: d[v]=d[u]+1; q.append(v)\nprint(sum(x>=0 and x%2==0 for x in d))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "2"
   ],
   [
    "3 1\n0 1\n",
    "1"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L22-07",
  "level": 22,
  "title": "Within two steps",
  "type": "Breadth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Within two steps.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Number of vertices within two edges of 0",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: within two steps.",
   "Count distances 0 through 2."
  ],
  "solution": "Count distances 0 through 2.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nd=[-1]*n; d[0]=0; q=[0]\nfor u in q:\n for v in sorted(g[u]):\n  if d[v]<0: d[v]=d[u]+1; q.append(v)\nprint(sum(0<=x<=2 for x in d))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "4"
   ],
   [
    "3 1\n0 1\n",
    "2"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L22-08",
  "level": 22,
  "title": "Distance layer sizes",
  "type": "Breadth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Distance layer sizes.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Counts at distances 0 through maximum reachable distance",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: distance layer sizes.",
   "Count BFS layers."
  ],
  "solution": "Count BFS layers.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nd=[-1]*n; d[0]=0; q=[0]\nfor u in q:\n for v in sorted(g[u]):\n  if d[v]<0: d[v]=d[u]+1; q.append(v)\nprint(*(d.count(i) for i in range(max(d)+1)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "1 2 1"
   ],
   [
    "3 1\n0 1\n",
    "1 1"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L23-01",
  "level": 23,
  "title": "DFS traversal",
  "type": "Depth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "DFS traversal.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: DFS order from 0, ascending neighbors",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: dfs traversal.",
   "Visit each unvisited neighbor recursively."
  ],
  "solution": "Visit each unvisited neighbor recursively.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nseen=set(); order=[]\ndef dfs(u):\n seen.add(u); order.append(u)\n for v in sorted(g[u]):\n  if v not in seen: dfs(v)\ndfs(0)\nprint(*order)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "0 1 2 3"
   ],
   [
    "3 1\n0 1\n",
    "0 1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L23-02",
  "level": 23,
  "title": "Connected from zero",
  "type": "Depth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Connected from zero.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: 1 if all vertices reachable from 0 else 0",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: connected from zero.",
   "Compare visited count with n."
  ],
  "solution": "Compare visited count with n.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nseen=set(); order=[]\ndef dfs(u):\n seen.add(u); order.append(u)\n for v in sorted(g[u]):\n  if v not in seen: dfs(v)\ndfs(0)\nprint(int(len(seen)==n))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "1"
   ],
   [
    "3 1\n0 1\n",
    "0"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L23-03",
  "level": 23,
  "title": "Unvisited vertices",
  "type": "Depth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Unvisited vertices.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Unreachable vertices ascending",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: unvisited vertices.",
   "Use the visited set."
  ],
  "solution": "Use the visited set.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nseen=set(); order=[]\ndef dfs(u):\n seen.add(u); order.append(u)\n for v in sorted(g[u]):\n  if v not in seen: dfs(v)\ndfs(0)\nprint(*(u for u in range(n) if u not in seen))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    ""
   ],
   [
    "3 1\n0 1\n",
    "2"
   ],
   [
    "1 0\n",
    ""
   ]
  ]
 },
 {
  "id": "L23-04",
  "level": 23,
  "title": "Component size of zero",
  "type": "Depth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Component size of zero.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Size of component containing 0",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: component size of zero.",
   "Count DFS visited vertices."
  ],
  "solution": "Count DFS visited vertices.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nseen=set(); order=[]\ndef dfs(u):\n seen.add(u); order.append(u)\n for v in sorted(g[u]):\n  if v not in seen: dfs(v)\ndfs(0)\nprint(len(seen))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "4"
   ],
   [
    "3 1\n0 1\n",
    "2"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L23-05",
  "level": 23,
  "title": "Component count",
  "type": "Depth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Component count.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Number of connected components",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: component count.",
   "Start DFS at each unvisited vertex."
  ],
  "solution": "Start DFS at each unvisited vertex.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nseen=set()\ndef dfs(u):\n seen.add(u)\n for v in g[u]:\n  if v not in seen: dfs(v)\nc=0\nfor u in range(n):\n if u not in seen: c+=1; dfs(u)\nprint(c)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "1"
   ],
   [
    "3 1\n0 1\n",
    "2"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L23-06",
  "level": 23,
  "title": "Component sizes",
  "type": "Depth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Component sizes.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Component sizes ascending",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: component sizes.",
   "Count new vertices in each DFS."
  ],
  "solution": "Count new vertices in each DFS.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nseen=set(); order=[]\ndef dfs(u):\n seen.add(u); order.append(u)\n for v in sorted(g[u]):\n  if v not in seen: dfs(v)\ndfs(0)\nsizes=[len(seen)]\nfor u in range(n):\n if u not in seen:\n  old=len(seen); dfs(u); sizes.append(len(seen)-old)\nprint(*sorted(sizes))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "4"
   ],
   [
    "3 1\n0 1\n",
    "1 2"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L23-07",
  "level": 23,
  "title": "Largest vertex in component",
  "type": "Depth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Largest vertex in component.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Largest vertex reachable from 0",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: largest vertex in component.",
   "Take maximum visited ID."
  ],
  "solution": "Take maximum visited ID.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nseen=set(); order=[]\ndef dfs(u):\n seen.add(u); order.append(u)\n for v in sorted(g[u]):\n  if v not in seen: dfs(v)\ndfs(0)\nprint(max(seen))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "3"
   ],
   [
    "3 1\n0 1\n",
    "1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L23-08",
  "level": 23,
  "title": "Smallest unreachable vertex",
  "type": "Depth-first search",
  "difficulty": "Medium",
  "companies": [],
  "text": "Smallest unreachable vertex.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Smallest unreachable vertex or -1",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: smallest unreachable vertex.",
   "Scan IDs not in visited."
  ],
  "solution": "Scan IDs not in visited.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nseen=set(); order=[]\ndef dfs(u):\n seen.add(u); order.append(u)\n for v in sorted(g[u]):\n  if v not in seen: dfs(v)\ndfs(0)\nprint(next((u for u in range(n) if u not in seen),-1))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "-1"
   ],
   [
    "3 1\n0 1\n",
    "2"
   ],
   [
    "1 0\n",
    "-1"
   ]
  ]
 },
 {
  "id": "L24-01",
  "level": 24,
  "title": "Number of components",
  "type": "Disjoint set union",
  "difficulty": "Medium",
  "companies": [],
  "text": "Number of components.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Number of connected components",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: number of components.",
   "Count distinct representatives."
  ],
  "solution": "Count distinct representatives.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\np=list(range(n)); size=[1]*n\ndef find(x):\n while p[x]!=x: p[x]=p[p[x]]; x=p[x]\n return x\ndef union(x,y):\n x=find(x); y=find(y)\n if x==y: return False\n if size[x]<size[y]: x,y=y,x\n p[y]=x; size[x]+=size[y]; return True\nfor u in range(n):\n for v in g[u]:\n  if u<v: union(u,v)\nroots=[find(u) for u in range(n)]\nprint(len(set(roots)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "1"
   ],
   [
    "3 1\n0 1\n",
    "2"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L24-02",
  "level": 24,
  "title": "Connected endpoints",
  "type": "Disjoint set union",
  "difficulty": "Medium",
  "companies": [],
  "text": "Connected endpoints.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: 1 if 0 and n-1 connected else 0",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: connected endpoints.",
   "Compare representatives."
  ],
  "solution": "Compare representatives.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\np=list(range(n)); size=[1]*n\ndef find(x):\n while p[x]!=x: p[x]=p[p[x]]; x=p[x]\n return x\ndef union(x,y):\n x=find(x); y=find(y)\n if x==y: return False\n if size[x]<size[y]: x,y=y,x\n p[y]=x; size[x]+=size[y]; return True\nfor u in range(n):\n for v in g[u]:\n  if u<v: union(u,v)\nroots=[find(u) for u in range(n)]\nprint(int(roots[0]==roots[-1]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "1"
   ],
   [
    "3 1\n0 1\n",
    "0"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L24-03",
  "level": 24,
  "title": "Component sizes sorted",
  "type": "Disjoint set union",
  "difficulty": "Medium",
  "companies": [],
  "text": "Component sizes sorted.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Component sizes ascending",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: component sizes sorted.",
   "Count vertices by representative."
  ],
  "solution": "Count vertices by representative.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\np=list(range(n)); size=[1]*n\ndef find(x):\n while p[x]!=x: p[x]=p[p[x]]; x=p[x]\n return x\ndef union(x,y):\n x=find(x); y=find(y)\n if x==y: return False\n if size[x]<size[y]: x,y=y,x\n p[y]=x; size[x]+=size[y]; return True\nfor u in range(n):\n for v in g[u]:\n  if u<v: union(u,v)\nroots=[find(u) for u in range(n)]\nfrom collections import Counter\nprint(*sorted(Counter(roots).values()))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "4"
   ],
   [
    "3 1\n0 1\n",
    "1 2"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L24-04",
  "level": 24,
  "title": "Largest component",
  "type": "Disjoint set union",
  "difficulty": "Medium",
  "companies": [],
  "text": "Largest component.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Largest component size",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: largest component.",
   "Count representative frequencies."
  ],
  "solution": "Count representative frequencies.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\np=list(range(n)); size=[1]*n\ndef find(x):\n while p[x]!=x: p[x]=p[p[x]]; x=p[x]\n return x\ndef union(x,y):\n x=find(x); y=find(y)\n if x==y: return False\n if size[x]<size[y]: x,y=y,x\n p[y]=x; size[x]+=size[y]; return True\nfor u in range(n):\n for v in g[u]:\n  if u<v: union(u,v)\nroots=[find(u) for u in range(n)]\nfrom collections import Counter\nprint(max(Counter(roots).values()))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "4"
   ],
   [
    "3 1\n0 1\n",
    "2"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L24-05",
  "level": 24,
  "title": "Size of root component",
  "type": "Disjoint set union",
  "difficulty": "Medium",
  "companies": [],
  "text": "Size of root component.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Size of component containing 0",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: size of root component.",
   "Count matching representatives."
  ],
  "solution": "Count matching representatives.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\np=list(range(n)); size=[1]*n\ndef find(x):\n while p[x]!=x: p[x]=p[p[x]]; x=p[x]\n return x\ndef union(x,y):\n x=find(x); y=find(y)\n if x==y: return False\n if size[x]<size[y]: x,y=y,x\n p[y]=x; size[x]+=size[y]; return True\nfor u in range(n):\n for v in g[u]:\n  if u<v: union(u,v)\nroots=[find(u) for u in range(n)]\nprint(roots.count(roots[0]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "4"
   ],
   [
    "3 1\n0 1\n",
    "2"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L24-06",
  "level": 24,
  "title": "Redundant edges",
  "type": "Disjoint set union",
  "difficulty": "Medium",
  "companies": [],
  "text": "Redundant edges.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Number of edges beyond a spanning forest",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: redundant edges.",
   "A forest has n minus components edges."
  ],
  "solution": "A forest has n minus components edges.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\np=list(range(n)); size=[1]*n\ndef find(x):\n while p[x]!=x: p[x]=p[p[x]]; x=p[x]\n return x\ndef union(x,y):\n x=find(x); y=find(y)\n if x==y: return False\n if size[x]<size[y]: x,y=y,x\n p[y]=x; size[x]+=size[y]; return True\nfor u in range(n):\n for v in g[u]:\n  if u<v: union(u,v)\nroots=[find(u) for u in range(n)]\nprint(m-(n-len(set(roots))))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "1"
   ],
   [
    "3 1\n0 1\n",
    "0"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L24-07",
  "level": 24,
  "title": "Connected pairs",
  "type": "Disjoint set union",
  "difficulty": "Medium",
  "companies": [],
  "text": "Connected pairs.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: Number of unordered connected vertex pairs",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: connected pairs.",
   "Choose two vertices from each component."
  ],
  "solution": "Choose two vertices from each component.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\np=list(range(n)); size=[1]*n\ndef find(x):\n while p[x]!=x: p[x]=p[p[x]]; x=p[x]\n return x\ndef union(x,y):\n x=find(x); y=find(y)\n if x==y: return False\n if size[x]<size[y]: x,y=y,x\n p[y]=x; size[x]+=size[y]; return True\nfor u in range(n):\n for v in g[u]:\n  if u<v: union(u,v)\nroots=[find(u) for u in range(n)]\nfrom collections import Counter\nprint(sum(k*(k-1)//2 for k in Counter(roots).values()))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "6"
   ],
   [
    "3 1\n0 1\n",
    "1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L24-08",
  "level": 24,
  "title": "Is forest",
  "type": "Disjoint set union",
  "difficulty": "Medium",
  "companies": [],
  "text": "Is forest.\nFirst line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.\nOutput: 1 if graph is a forest else 0",
  "format": "First line n m (1 <= n <= 100, 0 <= m <= n*(n-1)/2). Next m lines: undirected edge u v, vertices 0 through n-1. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: is forest.",
   "A forest has n minus components edges."
  ],
  "solution": "A forest has n minus components edges.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\np=list(range(n)); size=[1]*n\ndef find(x):\n while p[x]!=x: p[x]=p[p[x]]; x=p[x]\n return x\ndef union(x,y):\n x=find(x); y=find(y)\n if x==y: return False\n if size[x]<size[y]: x,y=y,x\n p[y]=x; size[x]+=size[y]; return True\nfor u in range(n):\n for v in g[u]:\n  if u<v: union(u,v)\nroots=[find(u) for u in range(n)]\nprint(int(m==n-len(set(roots))))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n1 2\n2 3\n0 3\n",
    "0"
   ],
   [
    "3 1\n0 1\n",
    "1"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L25-01",
  "level": 25,
  "title": "Topological order",
  "type": "Topological sorting",
  "difficulty": "Hard",
  "companies": [],
  "text": "Topological order.\nFirst line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.\nOutput: One topological ordering using FIFO and input edge order",
  "format": "First line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: topological order.",
   "Use Kahn\u2019s indegree algorithm."
  ],
  "solution": "Use Kahn\u2019s indegree algorithm.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; rev=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); rev[v].append(u)\nfrom collections import deque\nind=[len(v) for v in rev]; q=deque(u for u in range(n) if ind[u]==0); topo=[]\nwhile q:\n u=q.popleft(); topo.append(u)\n for v in g[u]:\n  ind[v]-=1\n  if ind[v]==0: q.append(v)\nprint(*topo)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n0 2\n1 3\n2 3\n",
    "0 1 2 3"
   ],
   [
    "3 2\n0 1\n1 2\n",
    "0 1 2"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L25-02",
  "level": 25,
  "title": "Source count",
  "type": "Topological sorting",
  "difficulty": "Hard",
  "companies": [],
  "text": "Source count.\nFirst line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.\nOutput: Number of vertices with indegree zero",
  "format": "First line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: source count.",
   "Count empty reverse adjacency lists."
  ],
  "solution": "Count empty reverse adjacency lists.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; rev=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); rev[v].append(u)\nfrom collections import deque\nind=[len(v) for v in rev]; q=deque(u for u in range(n) if ind[u]==0); topo=[]\nwhile q:\n u=q.popleft(); topo.append(u)\n for v in g[u]:\n  ind[v]-=1\n  if ind[v]==0: q.append(v)\nprint(sum(not v for v in rev))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n0 2\n1 3\n2 3\n",
    "1"
   ],
   [
    "3 2\n0 1\n1 2\n",
    "1"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L25-03",
  "level": 25,
  "title": "Sink count",
  "type": "Topological sorting",
  "difficulty": "Hard",
  "companies": [],
  "text": "Sink count.\nFirst line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.\nOutput: Number of vertices with outdegree zero",
  "format": "First line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: sink count.",
   "Count empty outgoing lists."
  ],
  "solution": "Count empty outgoing lists.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; rev=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); rev[v].append(u)\nfrom collections import deque\nind=[len(v) for v in rev]; q=deque(u for u in range(n) if ind[u]==0); topo=[]\nwhile q:\n u=q.popleft(); topo.append(u)\n for v in g[u]:\n  ind[v]-=1\n  if ind[v]==0: q.append(v)\nprint(sum(not v for v in g))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n0 2\n1 3\n2 3\n",
    "1"
   ],
   [
    "3 2\n0 1\n1 2\n",
    "1"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L25-04",
  "level": 25,
  "title": "Longest path in DAG",
  "type": "Topological sorting",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest path in DAG.\nFirst line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.\nOutput: Longest path length in edges",
  "format": "First line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest path in dag.",
   "Relax edges in topological order."
  ],
  "solution": "Relax edges in topological order.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; rev=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); rev[v].append(u)\nfrom collections import deque\nind=[len(v) for v in rev]; q=deque(u for u in range(n) if ind[u]==0); topo=[]\nwhile q:\n u=q.popleft(); topo.append(u)\n for v in g[u]:\n  ind[v]-=1\n  if ind[v]==0: q.append(v)\nd=[0]*n\nfor u in topo:\n for v in g[u]: d[v]=max(d[v],d[u]+1)\nprint(max(d))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n0 2\n1 3\n2 3\n",
    "2"
   ],
   [
    "3 2\n0 1\n1 2\n",
    "2"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L25-05",
  "level": 25,
  "title": "Earliest task levels",
  "type": "Topological sorting",
  "difficulty": "Hard",
  "companies": [],
  "text": "Earliest task levels.\nFirst line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.\nOutput: Earliest level of each vertex, sources at level 0",
  "format": "First line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: earliest task levels.",
   "Propagate maximum predecessor level plus one."
  ],
  "solution": "Propagate maximum predecessor level plus one.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; rev=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); rev[v].append(u)\nfrom collections import deque\nind=[len(v) for v in rev]; q=deque(u for u in range(n) if ind[u]==0); topo=[]\nwhile q:\n u=q.popleft(); topo.append(u)\n for v in g[u]:\n  ind[v]-=1\n  if ind[v]==0: q.append(v)\nd=[0]*n\nfor u in topo:\n for v in g[u]: d[v]=max(d[v],d[u]+1)\nprint(*d)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n0 2\n1 3\n2 3\n",
    "0 1 1 2"
   ],
   [
    "3 2\n0 1\n1 2\n",
    "0 1 2"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L25-06",
  "level": 25,
  "title": "DAG path count",
  "type": "Topological sorting",
  "difficulty": "Hard",
  "companies": [],
  "text": "DAG path count.\nFirst line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.\nOutput: Number of directed paths from 0 to n-1, including empty path when n=1",
  "format": "First line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: dag path count.",
   "Propagate path counts in topological order."
  ],
  "solution": "Propagate path counts in topological order.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; rev=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); rev[v].append(u)\nfrom collections import deque\nind=[len(v) for v in rev]; q=deque(u for u in range(n) if ind[u]==0); topo=[]\nwhile q:\n u=q.popleft(); topo.append(u)\n for v in g[u]:\n  ind[v]-=1\n  if ind[v]==0: q.append(v)\nways=[0]*n; ways[0]=1\nfor u in topo:\n for v in g[u]: ways[v]+=ways[u]\nprint(ways[-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n0 2\n1 3\n2 3\n",
    "2"
   ],
   [
    "3 2\n0 1\n1 2\n",
    "1"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L25-07",
  "level": 25,
  "title": "DAG edge count",
  "type": "Topological sorting",
  "difficulty": "Hard",
  "companies": [],
  "text": "DAG edge count.\nFirst line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.\nOutput: Number of directed edges",
  "format": "First line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: dag edge count.",
   "Sum outgoing degrees."
  ],
  "solution": "Sum outgoing degrees.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; rev=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); rev[v].append(u)\nfrom collections import deque\nind=[len(v) for v in rev]; q=deque(u for u in range(n) if ind[u]==0); topo=[]\nwhile q:\n u=q.popleft(); topo.append(u)\n for v in g[u]:\n  ind[v]-=1\n  if ind[v]==0: q.append(v)\nprint(sum(map(len,g)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n0 2\n1 3\n2 3\n",
    "4"
   ],
   [
    "3 2\n0 1\n1 2\n",
    "2"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L25-08",
  "level": 25,
  "title": "DAG maximum outdegree",
  "type": "Topological sorting",
  "difficulty": "Hard",
  "companies": [],
  "text": "DAG maximum outdegree.\nFirst line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.\nOutput: Vertex with maximum outdegree, smallest ID on ties",
  "format": "First line n m (1 <= n <= 100). Next m lines directed edge u v, vertices 0 through n-1. No duplicate edges or self-loops. For these problems the graph is acyclic.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: dag maximum outdegree.",
   "Compare outgoing list lengths."
  ],
  "solution": "Compare outgoing list lengths.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; rev=[[] for _ in range(n)]\nfor _ in range(m):\n u,v=map(int,input().split()); g[u].append(v); rev[v].append(u)\nfrom collections import deque\nind=[len(v) for v in rev]; q=deque(u for u in range(n) if ind[u]==0); topo=[]\nwhile q:\n u=q.popleft(); topo.append(u)\n for v in g[u]:\n  ind[v]-=1\n  if ind[v]==0: q.append(v)\nprint(min(range(n),key=lambda u:(-len(g[u]),u)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1\n0 2\n1 3\n2 3\n",
    "0"
   ],
   [
    "3 2\n0 1\n1 2\n",
    "0"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L26-01",
  "level": 26,
  "title": "Climbing stairs",
  "type": "Dynamic programming basics",
  "difficulty": "Hard",
  "companies": [],
  "text": "Climbing stairs.\nOne integer n (1 to 25).\nOutput: Ways to climb n steps using 1 or 2 steps",
  "format": "One integer n (1 to 25).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: climbing stairs.",
   "Add ways to reach the previous two steps."
  ],
  "solution": "Add ways to reach the previous two steps.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nd=[1,1]\nfor i in range(2,n+1): d.append(d[-1]+d[-2])\nprint(d[n])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n",
    "8"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "10\n",
    "89"
   ]
  ]
 },
 {
  "id": "L26-02",
  "level": 26,
  "title": "Minimum steps to one",
  "type": "Dynamic programming basics",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimum steps to one.\nOne integer n (1 to 25).\nOutput: Minimum operations to reach 1 from n using subtract 1, divide by 2 or 3 when divisible",
  "format": "One integer n (1 to 25).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum steps to one.",
   "Build answers for smaller integers."
  ],
  "solution": "Build answers for smaller integers.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nd=[0]*(n+1)\nfor i in range(2,n+1):\n d[i]=1+d[i-1]\n for k in (2,3):\n  if i%k==0: d[i]=min(d[i],1+d[i//k])\nprint(d[n])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n",
    "3"
   ],
   [
    "1\n",
    "0"
   ],
   [
    "10\n",
    "3"
   ]
  ]
 },
 {
  "id": "L26-03",
  "level": 26,
  "title": "House robber line",
  "type": "Dynamic programming basics",
  "difficulty": "Hard",
  "companies": [],
  "text": "House robber line.\nOne integer n (1 to 25).\nOutput: Maximum sum of nonadjacent numbers from 1 through n",
  "format": "One integer n (1 to 25).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: house robber line.",
   "Choose or skip each house."
  ],
  "solution": "Choose or skip each house.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\na=list(range(1,n+1)); p=c=0\nfor x in a: p,c=c,max(c,p+x)\nprint(c)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n",
    "9"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "10\n",
    "30"
   ]
  ]
 },
 {
  "id": "L26-04",
  "level": 26,
  "title": "Tile a 2 by n board",
  "type": "Dynamic programming basics",
  "difficulty": "Hard",
  "companies": [],
  "text": "Tile a 2 by n board.\nOne integer n (1 to 25).\nOutput: Number of domino tilings of a 2 by n board",
  "format": "One integer n (1 to 25).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: tile a 2 by n board.",
   "Place one vertical or two horizontal dominoes."
  ],
  "solution": "Place one vertical or two horizontal dominoes.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nd=[1,1]\nfor i in range(2,n+1): d.append(d[-1]+d[-2])\nprint(d[n])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n",
    "8"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "10\n",
    "89"
   ]
  ]
 },
 {
  "id": "L26-05",
  "level": 26,
  "title": "Minimum coins 1 3 4",
  "type": "Dynamic programming basics",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimum coins 1 3 4.\nOne integer n (1 to 25).\nOutput: Minimum coins to make n using unlimited 1, 3, 4",
  "format": "One integer n (1 to 25).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum coins 1 3 4.",
   "Try each final coin."
  ],
  "solution": "Try each final coin.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nd=[0]+[n+1]*n\nfor i in range(1,n+1): d[i]=1+min(d[i-c] for c in (1,3,4) if c<=i)\nprint(d[n])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n",
    "2"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "10\n",
    "3"
   ]
  ]
 },
 {
  "id": "L26-06",
  "level": 26,
  "title": "Ordered sums 1 2 3",
  "type": "Dynamic programming basics",
  "difficulty": "Hard",
  "companies": [],
  "text": "Ordered sums 1 2 3.\nOne integer n (1 to 25).\nOutput: Number of ordered sequences of 1, 2, 3 summing to n",
  "format": "One integer n (1 to 25).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: ordered sums 1 2 3.",
   "Sum over last choice."
  ],
  "solution": "Sum over last choice.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nd=[1]+[0]*n\nfor i in range(1,n+1): d[i]=sum(d[i-k] for k in (1,2,3) if i>=k)\nprint(d[n])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n",
    "13"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "10\n",
    "274"
   ]
  ]
 },
 {
  "id": "L26-07",
  "level": 26,
  "title": "Integer break",
  "type": "Dynamic programming basics",
  "difficulty": "Hard",
  "companies": [],
  "text": "Integer break.\nOne integer n (1 to 25).\nOutput: Maximum product splitting n into at least two positive integers, 0 for n=1",
  "format": "One integer n (1 to 25).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: integer break.",
   "Try the first part."
  ],
  "solution": "Try the first part.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nd=[0]*(n+1)\nd[1]=1\nfor i in range(2,n+1): d[i]=max(max(j*(i-j),j*d[i-j]) for j in range(1,i))\nprint(d[n] if n>1 else 0)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n",
    "6"
   ],
   [
    "1\n",
    "0"
   ],
   [
    "10\n",
    "36"
   ]
  ]
 },
 {
  "id": "L26-08",
  "level": 26,
  "title": "Count binary strings no adjacent ones",
  "type": "Dynamic programming basics",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count binary strings no adjacent ones.\nOne integer n (1 to 25).\nOutput: Number of length-n binary strings without consecutive ones",
  "format": "One integer n (1 to 25).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count binary strings no adjacent ones.",
   "Track strings ending in zero or one."
  ],
  "solution": "Track strings ending in zero or one.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\na,b=1,1\nfor i in range(n): a,b=b,a+b\nprint(a) \n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n",
    "8"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "10\n",
    "89"
   ]
  ]
 },
 {
  "id": "L27-01",
  "level": 27,
  "title": "Longest increasing subsequence",
  "type": "Two-dimensional DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest increasing subsequence.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Length of longest strictly increasing subsequence",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest increasing subsequence.",
   "Extend smaller earlier values."
  ],
  "solution": "Extend smaller earlier values.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nd=[1]*n\nfor i in range(n):\n for j in range(i):\n  if a[j]<a[i]: d[i]=max(d[i],d[j]+1)\nprint(max(d))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "3"
   ],
   [
    "7\n",
    "1"
   ]
  ]
 },
 {
  "id": "L27-02",
  "level": 27,
  "title": "Longest decreasing subsequence",
  "type": "Two-dimensional DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest decreasing subsequence.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Length of longest strictly decreasing subsequence",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest decreasing subsequence.",
   "Extend larger earlier values."
  ],
  "solution": "Extend larger earlier values.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nd=[1]*n\nfor i in range(n):\n for j in range(i):\n  if a[j]>a[i]: d[i]=max(d[i],d[j]+1)\nprint(max(d))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "1"
   ]
  ]
 },
 {
  "id": "L27-03",
  "level": 27,
  "title": "Longest palindromic subsequence",
  "type": "Two-dimensional DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest palindromic subsequence.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Length of longest palindromic subsequence",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest palindromic subsequence.",
   "Compare endpoints of each interval."
  ],
  "solution": "Compare endpoints of each interval.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nd=[[0]*n for _ in a]\nfor i in range(n-1,-1,-1):\n d[i][i]=1\n for j in range(i+1,n):\n  d[i][j]=2+(d[i+1][j-1] if j>i+1 else 0) if a[i]==a[j] else max(d[i+1][j],d[i][j-1])\nprint(d[0][-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "3"
   ],
   [
    "7\n",
    "1"
   ]
  ]
 },
 {
  "id": "L27-04",
  "level": 27,
  "title": "Subset sum count table",
  "type": "Two-dimensional DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Subset sum count table.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Number of index subsets of absolute values summing to floor(total/2)",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: subset sum count table.",
   "Update sums backwards for each value."
  ],
  "solution": "Update sums backwards for each value.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=[abs(x) for x in a]; target=sum(b)//2\nd=[0]*(target+1); d[0]=1\nfor x in b:\n for j in range(target,x-1,-1): d[j]+=d[j-x]\nprint(d[target])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "0"
   ]
  ]
 },
 {
  "id": "L27-05",
  "level": 27,
  "title": "Equal partition",
  "type": "Two-dimensional DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Equal partition.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: 1 if absolute values partition into equal sums else 0",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: equal partition.",
   "Track reachable sums."
  ],
  "solution": "Track reachable sums.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=[abs(x) for x in a]; total=sum(b); d={0}\nfor x in b: d |= {v+x for v in d}\nprint(int(total%2==0 and total//2 in d))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "0"
   ]
  ]
 },
 {
  "id": "L27-06",
  "level": 27,
  "title": "Minimum deletions to nondecreasing",
  "type": "Two-dimensional DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimum deletions to nondecreasing.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Minimum deletions to make sequence nondecreasing",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum deletions to nondecreasing.",
   "Keep a longest nondecreasing subsequence."
  ],
  "solution": "Keep a longest nondecreasing subsequence.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nd=[1]*n\nfor i in range(n):\n for j in range(i):\n  if a[j]<=a[i]: d[i]=max(d[i],d[j]+1)\nprint(n-max(d))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "0"
   ]
  ]
 },
 {
  "id": "L27-07",
  "level": 27,
  "title": "Maximum subarray table",
  "type": "Two-dimensional DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum subarray table.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Maximum nonempty contiguous subarray sum",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum subarray table.",
   "Build interval sums (then optimize to Kadane)."
  ],
  "solution": "Build interval sums (then optimize to Kadane).",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nd=[[0]*n for _ in a]\nfor i in range(n):\n d[i][i]=a[i]\n for j in range(i+1,n): d[i][j]=d[i][j-1]+a[j]\nprint(max(d[i][j] for i in range(n) for j in range(i,n)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "14"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ]
  ]
 },
 {
  "id": "L27-08",
  "level": 27,
  "title": "Minimum adjacent merge cost",
  "type": "Two-dimensional DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimum adjacent merge cost.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Minimum cost to merge adjacent piles of absolute sizes, cost sum of merged piles",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum adjacent merge cost.",
   "Split the interval at the last merge."
  ],
  "solution": "Split the interval at the last merge.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=[abs(x) for x in a]; p=[0]\nfor x in b: p.append(p[-1]+x)\nd=[[0]*n for _ in a]\nfor length in range(2,n+1):\n for i in range(n-length+1):\n  j=i+length-1; d[i][j]=min(d[i][k]+d[k+1][j] for k in range(i,j))+p[j+1]-p[i]\nprint(d[0][-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "32"
   ],
   [
    "-2 0 2 -2\n",
    "12"
   ],
   [
    "7\n",
    "0"
   ]
  ]
 },
 {
  "id": "L28-01",
  "level": 28,
  "title": "Count distinct prefixes",
  "type": "Tries and prefix strings",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count distinct prefixes.\nOne lowercase string s of length 1 to 100.\nOutput: Number of distinct nonempty prefixes of s",
  "format": "One lowercase string s of length 1 to 100.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count distinct prefixes.",
   "Insert each prefix into a set or trie."
  ],
  "solution": "Insert each prefix into a set or trie.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(len({s[:i] for i in range(1,len(s)+1)}))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "7"
   ],
   [
    "aab\n",
    "3"
   ],
   [
    "x\n",
    "1"
   ]
  ]
 },
 {
  "id": "L28-02",
  "level": 28,
  "title": "Count distinct substrings",
  "type": "Tries and prefix strings",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count distinct substrings.\nOne lowercase string s of length 1 to 100.\nOutput: Number of distinct nonempty substrings",
  "format": "One lowercase string s of length 1 to 100.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count distinct substrings.",
   "Insert substrings into a set (small inputs)."
  ],
  "solution": "Insert substrings into a set (small inputs).",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(len({s[i:j] for i in range(len(s)) for j in range(i+1,len(s)+1)}))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "21"
   ],
   [
    "aab\n",
    "5"
   ],
   [
    "x\n",
    "1"
   ]
  ]
 },
 {
  "id": "L28-03",
  "level": 28,
  "title": "Count prefixes ending in a",
  "type": "Tries and prefix strings",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count prefixes ending in a.\nOne lowercase string s of length 1 to 100.\nOutput: Number of nonempty prefixes ending in a",
  "format": "One lowercase string s of length 1 to 100.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count prefixes ending in a.",
   "Each a contributes one prefix."
  ],
  "solution": "Each a contributes one prefix.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(sum(s[i]=='a' for i in range(len(s))))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "4"
   ],
   [
    "aab\n",
    "2"
   ],
   [
    "x\n",
    "0"
   ]
  ]
 },
 {
  "id": "L28-04",
  "level": 28,
  "title": "Longest repeated prefix",
  "type": "Tries and prefix strings",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest repeated prefix.\nOne lowercase string s of length 1 to 100.\nOutput: Length of longest prefix occurring again starting after index 0",
  "format": "One lowercase string s of length 1 to 100.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest repeated prefix.",
   "Test prefix occurrence."
  ],
  "solution": "Test prefix occurrence.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(max((i for i in range(1,len(s)) if s.find(s[:i],1)>=0),default=0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "3"
   ],
   [
    "aab\n",
    "1"
   ],
   [
    "x\n",
    "0"
   ]
  ]
 },
 {
  "id": "L28-05",
  "level": 28,
  "title": "Longest common prefix of suffixes",
  "type": "Tries and prefix strings",
  "difficulty": "Hard",
  "companies": [],
  "text": "Find the length of the longest common prefix of all suffixes of s.\nOne lowercase string s of length 1 to 100.\nOutput: Length of common prefix.",
  "format": "One lowercase string s of length 1 to 100.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest common prefix of suffixes.",
   "The final suffix has length one, so check its character against the first. "
  ],
  "solution": "The last suffix has one character, so the common prefix length is one exactly when the first and last characters match.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(int(s[0]==s[-1]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "1"
   ],
   [
    "aab\n",
    "0"
   ],
   [
    "x\n",
    "1"
   ]
  ]
 },
 {
  "id": "L28-06",
  "level": 28,
  "title": "Prefix palindrome count",
  "type": "Tries and prefix strings",
  "difficulty": "Hard",
  "companies": [],
  "text": "Prefix palindrome count.\nOne lowercase string s of length 1 to 100.\nOutput: Number of nonempty palindromic prefixes",
  "format": "One lowercase string s of length 1 to 100.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: prefix palindrome count.",
   "Compare each prefix with its reverse."
  ],
  "solution": "Compare each prefix with its reverse.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(sum(s[:i]==s[:i][::-1] for i in range(1,len(s)+1)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "3"
   ],
   [
    "aab\n",
    "2"
   ],
   [
    "x\n",
    "1"
   ]
  ]
 },
 {
  "id": "L28-07",
  "level": 28,
  "title": "Suffix matching prefix",
  "type": "Tries and prefix strings",
  "difficulty": "Hard",
  "companies": [],
  "text": "Suffix matching prefix.\nOne lowercase string s of length 1 to 100.\nOutput: Length of longest proper prefix also suffix",
  "format": "One lowercase string s of length 1 to 100.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: suffix matching prefix.",
   "Compare lengths below full string."
  ],
  "solution": "Compare lengths below full string.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(max((i for i in range(1,len(s)) if s[:i]==s[-i:]),default=0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "3"
   ],
   [
    "aab\n",
    "0"
   ],
   [
    "x\n",
    "0"
   ]
  ]
 },
 {
  "id": "L28-08",
  "level": 28,
  "title": "Count trie nodes",
  "type": "Tries and prefix strings",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count trie nodes.\nOne lowercase string s of length 1 to 100.\nOutput: Nodes in trie of all suffixes including root",
  "format": "One lowercase string s of length 1 to 100.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count trie nodes.",
   "Each distinct substring is a prefix of a suffix."
  ],
  "solution": "Each distinct substring is a prefix of a suffix.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(1+len({s[i:j] for i in range(len(s)) for j in range(i+1,len(s)+1)}))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "22"
   ],
   [
    "aab\n",
    "6"
   ],
   [
    "x\n",
    "2"
   ]
  ]
 },
 {
  "id": "L29-01",
  "level": 29,
  "title": "XOR of all values",
  "type": "Bit manipulation",
  "difficulty": "Hard",
  "companies": [],
  "text": "XOR of all values.\nOne line of space-separated integers from 0 to 1000000 (at least one).\nOutput: Bitwise XOR of all values",
  "format": "One line of space-separated integers from 0 to 1000000 (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: xor of all values.",
   "Accumulate with XOR."
  ],
  "solution": "Accumulate with XOR.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nv=0\nfor x in a: v^=x\nprint(v)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "0 2 8\n",
    "10"
   ],
   [
    "7\n",
    "7"
   ]
  ]
 },
 {
  "id": "L29-02",
  "level": 29,
  "title": "Count set bits total",
  "type": "Bit manipulation",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count set bits total.\nOne line of space-separated integers from 0 to 1000000 (at least one).\nOutput: Total number of 1 bits",
  "format": "One line of space-separated integers from 0 to 1000000 (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count set bits total.",
   "Count bits in each value."
  ],
  "solution": "Count bits in each value.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(x.bit_count() for x in a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "7"
   ],
   [
    "0 2 8\n",
    "2"
   ],
   [
    "7\n",
    "3"
   ]
  ]
 },
 {
  "id": "L29-03",
  "level": 29,
  "title": "Power of two count",
  "type": "Bit manipulation",
  "difficulty": "Hard",
  "companies": [],
  "text": "Power of two count.\nOne line of space-separated integers from 0 to 1000000 (at least one).\nOutput: Count of powers of two",
  "format": "One line of space-separated integers from 0 to 1000000 (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: power of two count.",
   "A power of two has one set bit."
  ],
  "solution": "A power of two has one set bit.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(x>0 and x&(x-1)==0 for x in a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "0 2 8\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ]
  ]
 },
 {
  "id": "L29-04",
  "level": 29,
  "title": "Unique value among pairs",
  "type": "Bit manipulation",
  "difficulty": "Hard",
  "companies": [],
  "text": "Unique value among pairs.\nOne line of space-separated integers from 0 to 1000000 (at least one).\nOutput: Values occurring exactly once ascending",
  "format": "One line of space-separated integers from 0 to 1000000 (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: unique value among pairs.",
   "Use frequencies (not XOR unless all others occur twice)."
  ],
  "solution": "Use frequencies (not XOR unless all others occur twice).",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import Counter\nc=Counter(a)\nprint(*sorted(x for x in c if c[x]==1))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 4 5"
   ],
   [
    "0 2 8\n",
    "0 2 8"
   ],
   [
    "7\n",
    "7"
   ]
  ]
 },
 {
  "id": "L29-05",
  "level": 29,
  "title": "Bitwise AND",
  "type": "Bit manipulation",
  "difficulty": "Hard",
  "companies": [],
  "text": "Bitwise AND.\nOne line of space-separated integers from 0 to 1000000 (at least one).\nOutput: Bitwise AND of all values",
  "format": "One line of space-separated integers from 0 to 1000000 (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bitwise and.",
   "Accumulate AND."
  ],
  "solution": "Accumulate AND.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nv=a[0]\nfor x in a[1:]: v &= x\nprint(v)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "0 2 8\n",
    "0"
   ],
   [
    "7\n",
    "7"
   ]
  ]
 },
 {
  "id": "L29-06",
  "level": 29,
  "title": "Bitwise OR",
  "type": "Bit manipulation",
  "difficulty": "Hard",
  "companies": [],
  "text": "Bitwise OR.\nOne line of space-separated integers from 0 to 1000000 (at least one).\nOutput: Bitwise OR of all values",
  "format": "One line of space-separated integers from 0 to 1000000 (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bitwise or.",
   "Accumulate OR."
  ],
  "solution": "Accumulate OR.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nv=0\nfor x in a: v |= x\nprint(v)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "7"
   ],
   [
    "0 2 8\n",
    "10"
   ],
   [
    "7\n",
    "7"
   ]
  ]
 },
 {
  "id": "L29-07",
  "level": 29,
  "title": "Maximum bit length",
  "type": "Bit manipulation",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum bit length.\nOne line of space-separated integers from 0 to 1000000 (at least one).\nOutput: Maximum number of bits needed, zero needs zero bits",
  "format": "One line of space-separated integers from 0 to 1000000 (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum bit length.",
   "Find the highest set bit."
  ],
  "solution": "Find the highest set bit.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(max(x.bit_length() for x in a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "0 2 8\n",
    "4"
   ],
   [
    "7\n",
    "3"
   ]
  ]
 },
 {
  "id": "L29-08",
  "level": 29,
  "title": "XOR of all pairs",
  "type": "Bit manipulation",
  "difficulty": "Hard",
  "companies": [],
  "text": "XOR of all pairs.\nOne line of space-separated integers from 0 to 1000000 (at least one).\nOutput: XOR of XORs of all unordered index pairs",
  "format": "One line of space-separated integers from 0 to 1000000 (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: xor of all pairs.",
   "Each element occurs n-1 times."
  ],
  "solution": "Each element occurs n-1 times.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nv=0\nfor x in a:\n if (n-1)%2: v ^= x\nprint(v)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "0 2 8\n",
    "0"
   ],
   [
    "7\n",
    "0"
   ]
  ]
 },
 {
  "id": "L30-01",
  "level": 30,
  "title": "Prefix maximum",
  "type": "Advanced array techniques",
  "difficulty": "Hard",
  "companies": [],
  "text": "Prefix maximum.\nOne line of space-separated integers (at least one).\nOutput: Maximum of each prefix",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: prefix maximum.",
   "Maintain running maximum."
  ],
  "solution": "Maintain running maximum.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nout=[]; best=a[0]\nfor x in a: best=max(best,x); out.append(best)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3 3 4 4 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 0 2 2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2 2"
   ]
  ]
 },
 {
  "id": "L30-02",
  "level": 30,
  "title": "Suffix minimum",
  "type": "Advanced array techniques",
  "difficulty": "Hard",
  "companies": [],
  "text": "Suffix minimum.\nOne line of space-separated integers (at least one).\nOutput: Minimum of each suffix",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: suffix minimum.",
   "Scan from right."
  ],
  "solution": "Scan from right.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nout=[]; best=a[-1]\nfor x in reversed(a): best=min(best,x); out.append(best)\nprint(*out[::-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 1 1 1 5"
   ],
   [
    "-2 0 2 -2\n",
    "-2 -2 -2 -2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3 -3 0 2 2"
   ]
  ]
 },
 {
  "id": "L30-03",
  "level": 30,
  "title": "Equilibrium index",
  "type": "Advanced array techniques",
  "difficulty": "Hard",
  "companies": [],
  "text": "Equilibrium index.\nOne line of space-separated integers (at least one).\nOutput: First zero-based index with equal sums on either side or -1",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: equilibrium index.",
   "Use total and left sum."
  ],
  "solution": "Use total and left sum.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ntotal=sum(a); left=0; ans=-1\nfor i,x in enumerate(a):\n if left==total-left-x: ans=i; break\n left+=x\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "-1"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-1"
   ]
  ]
 },
 {
  "id": "L30-04",
  "level": 30,
  "title": "Product except self",
  "type": "Advanced array techniques",
  "difficulty": "Hard",
  "companies": [],
  "text": "Product except self.\nOne line of space-separated integers (at least one).\nOutput: Product of all other elements for each index",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: product except self.",
   "Multiply prefix and suffix products."
  ],
  "solution": "Multiply prefix and suffix products.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nout=[1]*n; p=1\nfor i in range(n): out[i]=p; p*=a[i]\np=1\nfor i in range(n-1,-1,-1): out[i]*=p; p*=a[i]\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "20 60 15 60 12"
   ],
   [
    "-2 0 2 -2\n",
    "0 8 0 0"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "0 0 36 0 0"
   ]
  ]
 },
 {
  "id": "L30-05",
  "level": 30,
  "title": "Maximum difference later minus earlier",
  "type": "Advanced array techniques",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum difference later minus earlier.\nOne line of space-separated integers (at least one).\nOutput: Maximum a[j]-a[i] for i less than j or NONE",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum difference later minus earlier.",
   "Track smallest earlier value."
  ],
  "solution": "Track smallest earlier value.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nif n<2: print('NONE')\nelse:\n low=a[0]; best=a[1]-a[0]\n for x in a[1:]: best=max(best,x-low); low=min(low,x)\n print(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4"
   ],
   [
    "-2 0 2 -2\n",
    "4"
   ],
   [
    "7\n",
    "NONE"
   ],
   [
    "0\n",
    "NONE"
   ],
   [
    "-3 -3 0 2 2\n",
    "5"
   ]
  ]
 },
 {
  "id": "L30-06",
  "level": 30,
  "title": "Count subarrays sum zero",
  "type": "Advanced array techniques",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count subarrays sum zero.\nOne line of space-separated integers (at least one).\nOutput: Number of zero-sum nonempty subarrays",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count subarrays sum zero.",
   "Equal prefix sums delimit a zero-sum range."
  ],
  "solution": "Equal prefix sums delimit a zero-sum range.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import Counter\nc=Counter({0:1}); p=ans=0\nfor x in a: p+=x; ans+=c[p]; c[p]+=1\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "4"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L30-07",
  "level": 30,
  "title": "Longest zero-sum subarray",
  "type": "Advanced array techniques",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest zero-sum subarray.\nOne line of space-separated integers (at least one).\nOutput: Length of longest zero-sum subarray",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest zero-sum subarray.",
   "Store earliest prefix index."
  ],
  "solution": "Store earliest prefix index.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfirst={0:-1}; p=best=0\nfor i,x in enumerate(a):\n p+=x\n if p in first: best=max(best,i-first[p])\n else: first[p]=i\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "3"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L30-08",
  "level": 30,
  "title": "Trapping rain water",
  "type": "Advanced array techniques",
  "difficulty": "Hard",
  "companies": [],
  "text": "Trapping rain water.\nOne line of space-separated integers (at least one).\nOutput: Water trapped between absolute-value bar heights",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: trapping rain water.",
   "Move the side with the smaller boundary."
  ],
  "solution": "Move the side with the smaller boundary.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=[abs(x) for x in a]; l=0; r=n-1; lm=rm=ans=0\nwhile l<=r:\n if b[l]<=b[r]: lm=max(lm,b[l]); ans+=lm-b[l]; l+=1\n else: rm=max(rm,b[r]); ans+=rm-b[r]; r-=1\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L31-01",
  "level": 31,
  "title": "Range sum table",
  "type": "Range queries and segment trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Range sum table.\nOne line of space-separated integers (at least one).\nOutput: Sum of suffix starting at index floor(n/2)",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: range sum table.",
   "Use prefix sums or a segment tree."
  ],
  "solution": "Use prefix sums or a segment tree.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\np=[0]\nfor x in a: p.append(p[-1]+x)\nprint(p[-1]-p[n//2])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "10"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "4"
   ]
  ]
 },
 {
  "id": "L31-02",
  "level": 31,
  "title": "Range minimum",
  "type": "Range queries and segment trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Range minimum.\nOne line of space-separated integers (at least one).\nOutput: Minimum over full range",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: range minimum.",
   "Build a segment tree bottom-up."
  ],
  "solution": "Build a segment tree bottom-up.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nsize=1\nwhile size<n: size*=2\nt=[float('inf')]*(2*size); t[size:size+n]=a\nfor i in range(size-1,0,-1): t[i]=min(t[2*i],t[2*i+1])\nprint(t[1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-3"
   ]
  ]
 },
 {
  "id": "L31-03",
  "level": 31,
  "title": "Range maximum",
  "type": "Range queries and segment trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Range maximum.\nOne line of space-separated integers (at least one).\nOutput: Maximum over full range",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: range maximum.",
   "Build a max tree."
  ],
  "solution": "Build a max tree.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nsize=1\nwhile size<n: size*=2\nt=[float('-inf')]*(2*size); t[size:size+n]=a\nfor i in range(size-1,0,-1): t[i]=max(t[2*i],t[2*i+1])\nprint(t[1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L31-04",
  "level": 31,
  "title": "Range gcd",
  "type": "Range queries and segment trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Range gcd.\nOne line of space-separated integers (at least one).\nOutput: GCD of all elements",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: range gcd.",
   "Combine children using GCD."
  ],
  "solution": "Combine children using GCD.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport math\nsize=1\nwhile size<n: size*=2\nt=[0]*(2*size); t[size:size+n]=[abs(x) for x in a]\nfor i in range(size-1,0,-1): t[i]=math.gcd(t[2*i],t[2*i+1])\nprint(t[1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L31-05",
  "level": 31,
  "title": "Point update sum",
  "type": "Range queries and segment trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Point update sum.\nOne line of space-separated integers (at least one).\nOutput: Total after adding 1 to element at index floor(n/2)",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: point update sum.",
   "Update ancestors after changing a leaf."
  ],
  "solution": "Update ancestors after changing a leaf.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nsize=1\nwhile size<n: size*=2\nt=[0]*(2*size); t[size:size+n]=a\nfor i in range(size-1,0,-1): t[i]=t[2*i]+t[2*i+1]\ni=size+n//2; t[i]+=1\nwhile i>1: i//=2; t[i]=t[2*i]+t[2*i+1]\nprint(t[1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "15"
   ],
   [
    "-2 0 2 -2\n",
    "-1"
   ],
   [
    "7\n",
    "8"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "-1"
   ]
  ]
 },
 {
  "id": "L31-06",
  "level": 31,
  "title": "Range xor",
  "type": "Range queries and segment trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Range xor.\nOne line of space-separated integers (at least one).\nOutput: XOR of all values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: range xor.",
   "Combine child XORs."
  ],
  "solution": "Combine child XORs.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nsize=1\nwhile size<n: size*=2\nt=[0]*(2*size); t[size:size+n]=a\nfor i in range(size-1,0,-1): t[i]=t[2*i]^t[2*i+1]\nprint(t[1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L31-07",
  "level": 31,
  "title": "Range sum middle half",
  "type": "Range queries and segment trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Range sum middle half.\nOne line of space-separated integers (at least one).\nOutput: Sum of indices floor(n/4) through ceil(3n/4)-1",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: range sum middle half.",
   "Query a half-open interval in the tree."
  ],
  "solution": "Query a half-open interval in the tree.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nsize=1\nwhile size<n: size*=2\nt=[0]*(2*size); t[size:size+n]=a\nfor i in range(size-1,0,-1): t[i]=t[2*i]+t[2*i+1]\nl=size+n//4; r=size+(3*n+3)//4; ans=0\nwhile l<r:\n if l%2: ans+=t[l]; l+=1\n if r%2: r-=1; ans+=t[r]\n l//=2; r//=2\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "6"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-1"
   ]
  ]
 },
 {
  "id": "L31-08",
  "level": 31,
  "title": "Count zeros after update",
  "type": "Range queries and segment trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count zeros after update.\nOne line of space-separated integers (at least one).\nOutput: Zero count after setting element at index floor(n/2) to zero",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count zeros after update.",
   "Store zero indicators and update the leaf."
  ],
  "solution": "Store zero indicators and update the leaf.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nsize=1\nwhile size<n: size*=2\nt=[0]*(2*size); t[size:size+n]=[int(x==0) for x in a]\nfor i in range(size-1,0,-1): t[i]=t[2*i]+t[2*i+1]\ni=size+n//2; t[i]=1\nwhile i>1: i//=2; t[i]=t[2*i]+t[2*i+1]\nprint(t[1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L32-01",
  "level": 32,
  "title": "Prefix sum via BIT",
  "type": "Fenwick trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Prefix sum via BIT.\nOne line of space-separated integers (at least one).\nOutput: Sum of first floor(n/2) values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: prefix sum via bit.",
   "Update and query with lowbit."
  ],
  "solution": "Update and query with lowbit.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nt=[0]*(n+1)\nfor i,x in enumerate(a,1):\n while i<=n: t[i]+=x; i+=i&-i\ni=n//2; ans=0\nwhile i: ans+=t[i]; i-=i&-i\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "4"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-6"
   ]
  ]
 },
 {
  "id": "L32-02",
  "level": 32,
  "title": "Inversion count via BIT",
  "type": "Fenwick trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Inversion count via BIT.\nOne line of space-separated integers (at least one).\nOutput: Number of inversions",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: inversion count via bit.",
   "Coordinate-compress and count earlier values greater than current."
  ],
  "solution": "Coordinate-compress and count earlier values greater than current.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=sorted(set(a)); t=[0]*(len(b)+1); ans=0\nfrom bisect import bisect_left\nfor seen,x in enumerate(a):\n i=bisect_left(b,x)+1; j=i; s=0\n while j: s+=t[j]; j-=j&-j\n ans+=seen-s\n while i<len(t): t[i]+=1; i+=i&-i\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L32-03",
  "level": 32,
  "title": "Prefix xor via BIT",
  "type": "Fenwick trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Prefix xor via BIT.\nOne line of space-separated integers (at least one).\nOutput: XOR of first floor(n/2) values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: prefix xor via bit.",
   "Use XOR in the Fenwick tree."
  ],
  "solution": "Use XOR in the Fenwick tree.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nt=[0]*(n+1)\nfor i,x in enumerate(a,1):\n while i<=n: t[i]^=x; i+=i&-i\ni=n//2; ans=0\nwhile i: ans^=t[i]; i-=i&-i\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "-2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L32-04",
  "level": 32,
  "title": "Count smaller to right",
  "type": "Fenwick trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count smaller to right.\nOne line of space-separated integers (at least one).\nOutput: For each index count strictly smaller elements to its right",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count smaller to right.",
   "Scan right to left with compressed ranks."
  ],
  "solution": "Scan right to left with compressed ranks.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom bisect import bisect_left\nb=sorted(set(a)); t=[0]*(len(b)+1); out=[]\nfor x in reversed(a):\n i=bisect_left(b,x)+1; j=i-1; ans=0\n while j: ans+=t[j]; j-=j&-j\n out.append(ans)\n while i<len(t): t[i]+=1; i+=i&-i\nprint(*out[::-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2 0 1 0 0"
   ],
   [
    "-2 0 2 -2\n",
    "0 1 1 0"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0 0 0 0 0"
   ]
  ]
 },
 {
  "id": "L32-05",
  "level": 32,
  "title": "Prefix parity via BIT",
  "type": "Fenwick trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Prefix parity via BIT.\nOne line of space-separated integers (at least one).\nOutput: Parity of total sum",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: prefix parity via bit.",
   "Store parity counts in a Fenwick tree."
  ],
  "solution": "Store parity counts in a Fenwick tree.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nt=[0]*(n+1)\nfor i,x in enumerate(a,1):\n while i<=n: t[i]+=x%2; i+=i&-i\ni=n; ans=0\nwhile i: ans+=t[i]; i-=i&-i\nprint(ans%2)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "0"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L32-06",
  "level": 32,
  "title": "Range sum middle",
  "type": "Fenwick trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Range sum middle.\nOne line of space-separated integers (at least one).\nOutput: Sum of elements with indices floor(n/4) to n-floor(n/4)-1",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: range sum middle.",
   "Subtract two prefix queries."
  ],
  "solution": "Subtract two prefix queries.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nt=[0]*(n+1)\nfor i,x in enumerate(a,1):\n while i<=n: t[i]+=x; i+=i&-i\ndef pref(i):\n ans=0\n while i: ans+=t[i]; i-=i&-i\n return ans\nprint(pref(n-n//4)-pref(n//4))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "6"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-1"
   ]
  ]
 },
 {
  "id": "L32-07",
  "level": 32,
  "title": "Count prior smaller or equal",
  "type": "Fenwick trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count prior smaller or equal.\nOne line of space-separated integers (at least one).\nOutput: For each value count earlier values at most it",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count prior smaller or equal.",
   "Query before updating its rank."
  ],
  "solution": "Query before updating its rank.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom bisect import bisect_left\nb=sorted(set(a)); t=[0]*(len(b)+1); out=[]\nfor x in a:\n i=bisect_left(b,x)+1; j=i; ans=0\n while j: ans+=t[j]; j-=j&-j\n out.append(ans)\n while i<len(t): t[i]+=1; i+=i&-i\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0 0 2 1 4"
   ],
   [
    "-2 0 2 -2\n",
    "0 1 2 1"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0 1 2 3 4"
   ]
  ]
 },
 {
  "id": "L32-08",
  "level": 32,
  "title": "Range add point query",
  "type": "Fenwick trees",
  "difficulty": "Hard",
  "companies": [],
  "text": "Range add point query.\nOne line of space-separated integers (at least one).\nOutput: Value at index floor(n/2) after adding 3 to first floor(n/2)+1 values",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: range add point query.",
   "Use a difference array in a Fenwick tree."
  ],
  "solution": "Use a difference array in a Fenwick tree.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nt=[0]*(n+2)\ndef add(i,v):\n while i<=n: t[i]+=v; i+=i&-i\nfor i,x in enumerate(a,1): add(i,x-(a[i-2] if i>1 else 0))\nadd(1,3); add(n//2+2,-3); i=n//2+1; ans=0\nwhile i: ans+=t[i]; i-=i&-i\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "7"
   ],
   [
    "-2 0 2 -2\n",
    "5"
   ],
   [
    "7\n",
    "10"
   ],
   [
    "0\n",
    "3"
   ],
   [
    "-3 -3 0 2 2\n",
    "3"
   ]
  ]
 },
 {
  "id": "L33-01",
  "level": 33,
  "title": "KMP prefix function",
  "type": "String matching algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "KMP prefix function.\nOne nonempty lowercase string s. Patterns are defined by each task.\nOutput: Prefix function for every position",
  "format": "One nonempty lowercase string s. Patterns are defined by each task.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: kmp prefix function.",
   "Fallback using earlier prefix lengths."
  ],
  "solution": "Fallback using earlier prefix lengths.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\np=[0]*len(s)\nfor i in range(1,len(s)):\n j=p[i-1]\n while j and s[i]!=s[j]: j=p[j-1]\n if s[i]==s[j]: j+=1\n p[i]=j\nprint(*p)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "0 0 1 0 1 2 3"
   ],
   [
    "aab\n",
    "0 1 0"
   ],
   [
    "x\n",
    "0"
   ]
  ]
 },
 {
  "id": "L33-02",
  "level": 33,
  "title": "Longest border",
  "type": "String matching algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest border.\nOne nonempty lowercase string s. Patterns are defined by each task.\nOutput: Length of longest proper prefix also suffix",
  "format": "One nonempty lowercase string s. Patterns are defined by each task.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest border.",
   "Use final prefix function value."
  ],
  "solution": "Use final prefix function value.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\np=[0]*len(s)\nfor i in range(1,len(s)):\n j=p[i-1]\n while j and s[i]!=s[j]: j=p[j-1]\n if s[i]==s[j]: j+=1\n p[i]=j\nprint(p[-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "3"
   ],
   [
    "aab\n",
    "0"
   ],
   [
    "x\n",
    "0"
   ]
  ]
 },
 {
  "id": "L33-03",
  "level": 33,
  "title": "Shortest period",
  "type": "String matching algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Shortest period.\nOne nonempty lowercase string s. Patterns are defined by each task.\nOutput: Shortest length of a repeating block forming s exactly",
  "format": "One nonempty lowercase string s. Patterns are defined by each task.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: shortest period.",
   "Check whether n minus final prefix length divides n."
  ],
  "solution": "Check whether n minus final prefix length divides n.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\np=[0]*len(s)\nfor i in range(1,len(s)):\n j=p[i-1]\n while j and s[i]!=s[j]: j=p[j-1]\n if s[i]==s[j]: j+=1\n p[i]=j\nk=len(s)-p[-1]; print(k if len(s)%k==0 else len(s))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "7"
   ],
   [
    "aab\n",
    "3"
   ],
   [
    "x\n",
    "1"
   ]
  ]
 },
 {
  "id": "L33-04",
  "level": 33,
  "title": "Count occurrences of a",
  "type": "String matching algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count occurrences of a.\nOne nonempty lowercase string s. Patterns are defined by each task.\nOutput: Number of a characters",
  "format": "One nonempty lowercase string s. Patterns are defined by each task.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count occurrences of a.",
   "Scan for a."
  ],
  "solution": "Scan for a.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(s.count('a'))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "4"
   ],
   [
    "aab\n",
    "2"
   ],
   [
    "x\n",
    "0"
   ]
  ]
 },
 {
  "id": "L33-05",
  "level": 33,
  "title": "Count overlapping aa",
  "type": "String matching algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count overlapping aa.\nOne nonempty lowercase string s. Patterns are defined by each task.\nOutput: Number of occurrences of aa including overlaps",
  "format": "One nonempty lowercase string s. Patterns are defined by each task.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count overlapping aa.",
   "Check each start position."
  ],
  "solution": "Check each start position.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(sum(s[i:i+2]=='aa' for i in range(len(s)-1)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "0"
   ],
   [
    "aab\n",
    "1"
   ],
   [
    "x\n",
    "0"
   ]
  ]
 },
 {
  "id": "L33-06",
  "level": 33,
  "title": "Longest prefix appearing at least twice",
  "type": "String matching algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest prefix appearing at least twice.\nOne nonempty lowercase string s. Patterns are defined by each task.\nOutput: Length of longest prefix occurring again, overlaps allowed",
  "format": "One nonempty lowercase string s. Patterns are defined by each task.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest prefix appearing at least twice.",
   "Test candidate prefixes."
  ],
  "solution": "Test candidate prefixes.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(max((k for k in range(1,len(s)) if s.find(s[:k],1)>=0),default=0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "3"
   ],
   [
    "aab\n",
    "1"
   ],
   [
    "x\n",
    "0"
   ]
  ]
 },
 {
  "id": "L33-07",
  "level": 33,
  "title": "Count borders",
  "type": "String matching algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count borders.\nOne nonempty lowercase string s. Patterns are defined by each task.\nOutput: Number of nonempty proper prefixes also suffixes",
  "format": "One nonempty lowercase string s. Patterns are defined by each task.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count borders.",
   "Follow prefix-function links."
  ],
  "solution": "Follow prefix-function links.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\np=[0]*len(s)\nfor i in range(1,len(s)):\n j=p[i-1]\n while j and s[i]!=s[j]: j=p[j-1]\n if s[i]==s[j]: j+=1\n p[i]=j\nk=p[-1]; ans=0\nwhile k: ans+=1; k=p[k-1]\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "2"
   ],
   [
    "aab\n",
    "0"
   ],
   [
    "x\n",
    "0"
   ]
  ]
 },
 {
  "id": "L33-08",
  "level": 33,
  "title": "Minimal rotation",
  "type": "String matching algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimal rotation.\nOne nonempty lowercase string s. Patterns are defined by each task.\nOutput: Lexicographically smallest rotation",
  "format": "One nonempty lowercase string s. Patterns are defined by each task.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimal rotation.",
   "Compare rotations (quadratic baseline)."
  ],
  "solution": "Compare rotations (quadratic baseline).",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input().strip()\nprint(min(s[i:]+s[:i] for i in range(len(s))))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abacaba\n",
    "aabacab"
   ],
   [
    "aab\n",
    "aab"
   ],
   [
    "x\n",
    "x"
   ]
  ]
 },
 {
  "id": "L34-01",
  "level": 34,
  "title": "Dijkstra distances",
  "type": "Advanced graph algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Dijkstra distances.\nFirst line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.\nOutput: Shortest distances from 0, -1 if unreachable",
  "format": "First line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: dijkstra distances.",
   "Use a min-heap and relax edges."
  ],
  "solution": "Use a min-heap and relax edges.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; edges=[]\nfor _ in range(m):\n u,v,w=map(int,input().split()); g[u].append((v,w)); g[v].append((u,w)); edges.append((w,u,v))\nimport heapq\ninf=float('inf'); d=[inf]*n; d[0]=0; h=[(0,0)]\nwhile h:\n dist,u=heapq.heappop(h)\n if dist!=d[u]: continue\n for v,w in g[u]:\n  if dist+w<d[v]: d[v]=dist+w; heapq.heappush(h,(d[v],v))\nprint(*(-1 if x==inf else x for x in d))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1 2\n1 2 3\n2 3 1\n0 3 9\n",
    "0 2 5 6"
   ],
   [
    "3 1\n0 1 5\n",
    "0 5 -1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L34-02",
  "level": 34,
  "title": "Shortest distance to last",
  "type": "Advanced graph algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Shortest distance to last.\nFirst line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.\nOutput: Distance from 0 to n-1 or -1",
  "format": "First line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: shortest distance to last.",
   "Read the last Dijkstra distance."
  ],
  "solution": "Read the last Dijkstra distance.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; edges=[]\nfor _ in range(m):\n u,v,w=map(int,input().split()); g[u].append((v,w)); g[v].append((u,w)); edges.append((w,u,v))\nimport heapq\ninf=float('inf'); d=[inf]*n; d[0]=0; h=[(0,0)]\nwhile h:\n dist,u=heapq.heappop(h)\n if dist!=d[u]: continue\n for v,w in g[u]:\n  if dist+w<d[v]: d[v]=dist+w; heapq.heappush(h,(d[v],v))\nprint(-1 if d[-1]==inf else d[-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1 2\n1 2 3\n2 3 1\n0 3 9\n",
    "6"
   ],
   [
    "3 1\n0 1 5\n",
    "-1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L34-03",
  "level": 34,
  "title": "Reachable distance sum",
  "type": "Advanced graph algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Reachable distance sum.\nFirst line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.\nOutput: Sum of finite distances from 0",
  "format": "First line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: reachable distance sum.",
   "Ignore unreachable vertices."
  ],
  "solution": "Ignore unreachable vertices.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; edges=[]\nfor _ in range(m):\n u,v,w=map(int,input().split()); g[u].append((v,w)); g[v].append((u,w)); edges.append((w,u,v))\nimport heapq\ninf=float('inf'); d=[inf]*n; d[0]=0; h=[(0,0)]\nwhile h:\n dist,u=heapq.heappop(h)\n if dist!=d[u]: continue\n for v,w in g[u]:\n  if dist+w<d[v]: d[v]=dist+w; heapq.heappush(h,(d[v],v))\nprint(sum(x for x in d if x!=inf))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1 2\n1 2 3\n2 3 1\n0 3 9\n",
    "13"
   ],
   [
    "3 1\n0 1 5\n",
    "5"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L34-04",
  "level": 34,
  "title": "Maximum finite distance",
  "type": "Advanced graph algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum finite distance.\nFirst line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.\nOutput: Largest finite distance from 0",
  "format": "First line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum finite distance.",
   "Take maximum reachable distance."
  ],
  "solution": "Take maximum reachable distance.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; edges=[]\nfor _ in range(m):\n u,v,w=map(int,input().split()); g[u].append((v,w)); g[v].append((u,w)); edges.append((w,u,v))\nimport heapq\ninf=float('inf'); d=[inf]*n; d[0]=0; h=[(0,0)]\nwhile h:\n dist,u=heapq.heappop(h)\n if dist!=d[u]: continue\n for v,w in g[u]:\n  if dist+w<d[v]: d[v]=dist+w; heapq.heappush(h,(d[v],v))\nprint(max(x for x in d if x!=inf))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1 2\n1 2 3\n2 3 1\n0 3 9\n",
    "6"
   ],
   [
    "3 1\n0 1 5\n",
    "5"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L34-05",
  "level": 34,
  "title": "Minimum spanning forest cost",
  "type": "Advanced graph algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimum spanning forest cost.\nFirst line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.\nOutput: Minimum spanning forest weight",
  "format": "First line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum spanning forest cost.",
   "Use Kruskal and union-find."
  ],
  "solution": "Use Kruskal and union-find.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; edges=[]\nfor _ in range(m):\n u,v,w=map(int,input().split()); g[u].append((v,w)); g[v].append((u,w)); edges.append((w,u,v))\nimport heapq\ninf=float('inf'); d=[inf]*n; d[0]=0; h=[(0,0)]\nwhile h:\n dist,u=heapq.heappop(h)\n if dist!=d[u]: continue\n for v,w in g[u]:\n  if dist+w<d[v]: d[v]=dist+w; heapq.heappush(h,(d[v],v))\np=list(range(n))\ndef find(x):\n while p[x]!=x: p[x]=p[p[x]]; x=p[x]\n return x\ncost=0\nfor w,u,v in sorted(edges):\n a=find(u); b=find(v)\n if a!=b: p[a]=b; cost+=w\nprint(cost)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1 2\n1 2 3\n2 3 1\n0 3 9\n",
    "6"
   ],
   [
    "3 1\n0 1 5\n",
    "5"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L34-06",
  "level": 34,
  "title": "Minimum bottleneck path",
  "type": "Advanced graph algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimum bottleneck path.\nFirst line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.\nOutput: Minimum possible maximum edge on a path from 0 to n-1, -1 if none",
  "format": "First line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum bottleneck path.",
   "Add edges by weight until endpoints connect."
  ],
  "solution": "Add edges by weight until endpoints connect.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; edges=[]\nfor _ in range(m):\n u,v,w=map(int,input().split()); g[u].append((v,w)); g[v].append((u,w)); edges.append((w,u,v))\nimport heapq\ninf=float('inf'); d=[inf]*n; d[0]=0; h=[(0,0)]\nwhile h:\n dist,u=heapq.heappop(h)\n if dist!=d[u]: continue\n for v,w in g[u]:\n  if dist+w<d[v]: d[v]=dist+w; heapq.heappush(h,(d[v],v))\np=list(range(n))\ndef find(x):\n while p[x]!=x: x=p[x]\n return x\nans=0 if n==1 else -1\nfor w,u,v in sorted(edges):\n a=find(u); b=find(v)\n if a!=b: p[a]=b\n if find(0)==find(n-1): ans=w; break\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1 2\n1 2 3\n2 3 1\n0 3 9\n",
    "3"
   ],
   [
    "3 1\n0 1 5\n",
    "-1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L34-07",
  "level": 34,
  "title": "Count reachable vertices",
  "type": "Advanced graph algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count reachable vertices.\nFirst line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.\nOutput: Number of vertices reachable from 0",
  "format": "First line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count reachable vertices.",
   "Count finite distances."
  ],
  "solution": "Count finite distances.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; edges=[]\nfor _ in range(m):\n u,v,w=map(int,input().split()); g[u].append((v,w)); g[v].append((u,w)); edges.append((w,u,v))\nimport heapq\ninf=float('inf'); d=[inf]*n; d[0]=0; h=[(0,0)]\nwhile h:\n dist,u=heapq.heappop(h)\n if dist!=d[u]: continue\n for v,w in g[u]:\n  if dist+w<d[v]: d[v]=dist+w; heapq.heappush(h,(d[v],v))\nprint(sum(x!=inf for x in d))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1 2\n1 2 3\n2 3 1\n0 3 9\n",
    "4"
   ],
   [
    "3 1\n0 1 5\n",
    "2"
   ],
   [
    "1 0\n",
    "1"
   ]
  ]
 },
 {
  "id": "L34-08",
  "level": 34,
  "title": "Maximum spanning forest cost",
  "type": "Advanced graph algorithms",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum spanning forest cost.\nFirst line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.\nOutput: Maximum spanning forest weight",
  "format": "First line n m (1 to 100 vertices). Next m lines u v w: undirected edge, 0-based vertices, nonnegative weight. No self-loops or duplicate edges.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum spanning forest cost.",
   "Use Kruskal in descending weight order."
  ],
  "solution": "Use Kruskal in descending weight order.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]; edges=[]\nfor _ in range(m):\n u,v,w=map(int,input().split()); g[u].append((v,w)); g[v].append((u,w)); edges.append((w,u,v))\nimport heapq\ninf=float('inf'); d=[inf]*n; d[0]=0; h=[(0,0)]\nwhile h:\n dist,u=heapq.heappop(h)\n if dist!=d[u]: continue\n for v,w in g[u]:\n  if dist+w<d[v]: d[v]=dist+w; heapq.heappush(h,(d[v],v))\np=list(range(n))\ndef find(x):\n while p[x]!=x: x=p[x]\n return x\ncost=0\nfor w,u,v in sorted(edges,reverse=True):\n a=find(u); b=find(v)\n if a!=b: p[a]=b; cost+=w\nprint(cost)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 4\n0 1 2\n1 2 3\n2 3 1\n0 3 9\n",
    "14"
   ],
   [
    "3 1\n0 1 5\n",
    "5"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "L35-01",
  "level": 35,
  "title": "Next greater index",
  "type": "Monotonic stacks and queues",
  "difficulty": "Hard",
  "companies": [],
  "text": "Next greater index.\nOne line of space-separated integers (at least one).\nOutput: Index of next strictly greater element, -1 if absent",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: next greater index.",
   "Maintain decreasing stack of indices."
  ],
  "solution": "Maintain decreasing stack of indices.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nout=[-1]*n; st=[]\nfor i,x in enumerate(a):\n while st and a[st[-1]]<x: out[st.pop()]=i\n st.append(i)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2 2 4 4 -1"
   ],
   [
    "-2 0 2 -2\n",
    "1 2 -1 -1"
   ],
   [
    "7\n",
    "-1"
   ],
   [
    "0\n",
    "-1"
   ],
   [
    "-3 -3 0 2 2\n",
    "2 2 3 -1 -1"
   ]
  ]
 },
 {
  "id": "L35-02",
  "level": 35,
  "title": "Next smaller index",
  "type": "Monotonic stacks and queues",
  "difficulty": "Hard",
  "companies": [],
  "text": "Next smaller index.\nOne line of space-separated integers (at least one).\nOutput: Index of next strictly smaller element, -1 if absent",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: next smaller index.",
   "Maintain increasing stack."
  ],
  "solution": "Maintain increasing stack.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nout=[-1]*n; st=[]\nfor i,x in enumerate(a):\n while st and a[st[-1]]>x: out[st.pop()]=i\n st.append(i)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1 -1 3 -1 -1"
   ],
   [
    "-2 0 2 -2\n",
    "-1 3 3 -1"
   ],
   [
    "7\n",
    "-1"
   ],
   [
    "0\n",
    "-1"
   ],
   [
    "-3 -3 0 2 2\n",
    "-1 -1 -1 -1 -1"
   ]
  ]
 },
 {
  "id": "L35-03",
  "level": 35,
  "title": "Previous greater index",
  "type": "Monotonic stacks and queues",
  "difficulty": "Hard",
  "companies": [],
  "text": "Previous greater index.\nOne line of space-separated integers (at least one).\nOutput: Index of previous strictly greater element, -1 if absent",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: previous greater index.",
   "Pop smaller or equal values."
  ],
  "solution": "Pop smaller or equal values.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nout=[]; st=[]\nfor i,x in enumerate(a):\n while st and a[st[-1]]<=x: st.pop()\n out.append(st[-1] if st else -1); st.append(i)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "-1 0 -1 2 -1"
   ],
   [
    "-2 0 2 -2\n",
    "-1 -1 -1 2"
   ],
   [
    "7\n",
    "-1"
   ],
   [
    "0\n",
    "-1"
   ],
   [
    "-3 -3 0 2 2\n",
    "-1 -1 -1 -1 -1"
   ]
  ]
 },
 {
  "id": "L35-04",
  "level": 35,
  "title": "Daily temperatures",
  "type": "Monotonic stacks and queues",
  "difficulty": "Hard",
  "companies": [],
  "text": "Daily temperatures.\nOne line of space-separated integers (at least one).\nOutput: Distance to next strictly greater value, 0 if none",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: daily temperatures.",
   "Resolve indices when a greater value arrives."
  ],
  "solution": "Resolve indices when a greater value arrives.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nout=[0]*n; st=[]\nfor i,x in enumerate(a):\n while st and a[st[-1]]<x:\n  j=st.pop(); out[j]=i-j\n st.append(i)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2 1 2 1 0"
   ],
   [
    "-2 0 2 -2\n",
    "1 1 0 0"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2 1 1 0 0"
   ]
  ]
 },
 {
  "id": "L35-05",
  "level": 35,
  "title": "Largest histogram rectangle",
  "type": "Monotonic stacks and queues",
  "difficulty": "Hard",
  "companies": [],
  "text": "Largest histogram rectangle.\nOne line of space-separated integers (at least one).\nOutput: Largest rectangle area using absolute values as bar heights",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: largest histogram rectangle.",
   "Pop when a shorter bar ends a span."
  ],
  "solution": "Pop when a shorter bar ends a span.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=[abs(x) for x in a]+[0]; st=[]; best=0\nfor i,x in enumerate(b):\n while st and b[st[-1]]>x:\n  h=b[st.pop()]; w=i-(st[-1] if st else -1)-1; best=max(best,h*w)\n st.append(i)\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "4"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "6"
   ]
  ]
 },
 {
  "id": "L35-06",
  "level": 35,
  "title": "Sum of subarray minimums",
  "type": "Monotonic stacks and queues",
  "difficulty": "Hard",
  "companies": [],
  "text": "Sum of subarray minimums.\nOne line of space-separated integers (at least one).\nOutput: Sum of minimum values over all nonempty subarrays",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: sum of subarray minimums.",
   "Count spans where each value is the chosen minimum."
  ],
  "solution": "Count spans where each value is the chosen minimum.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nst=[]; ans=0\nfor i in range(n+1):\n while st and (i==n or a[st[-1]]>=a[i]):\n  j=st.pop(); l=st[-1] if st else -1; ans+=a[j]*(j-l)*(i-j)\n st.append(i)\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "24"
   ],
   [
    "-2 0 2 -2\n",
    "-12"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "-21"
   ]
  ]
 },
 {
  "id": "L35-07",
  "level": 35,
  "title": "Sum of subarray maximums",
  "type": "Monotonic stacks and queues",
  "difficulty": "Hard",
  "companies": [],
  "text": "Sum of subarray maximums.\nOne line of space-separated integers (at least one).\nOutput: Sum of maximum values over all nonempty subarrays",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: sum of subarray maximums.",
   "Count spans with a monotonic decreasing stack."
  ],
  "solution": "Count spans with a monotonic decreasing stack.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nst=[]; ans=0\nfor i in range(n+1):\n while st and (i==n or a[st[-1]]<=a[i]):\n  j=st.pop(); l=st[-1] if st else -1; ans+=a[j]*(j-l)*(i-j)\n st.append(i)\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "57"
   ],
   [
    "-2 0 2 -2\n",
    "8"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "9"
   ]
  ]
 },
 {
  "id": "L35-08",
  "level": 35,
  "title": "Shortest subarray sum at least 5",
  "type": "Monotonic stacks and queues",
  "difficulty": "Hard",
  "companies": [],
  "text": "Shortest subarray sum at least 5.\nOne line of space-separated integers (at least one).\nOutput: Length of shortest nonempty subarray with sum at least 5, or -1",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: shortest subarray sum at least 5.",
   "Maintain increasing prefix sums in a deque."
  ],
  "solution": "Maintain increasing prefix sums in a deque.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import deque\np=[0]\nfor x in a: p.append(p[-1]+x)\nq=deque(); best=n+1\nfor i,x in enumerate(p):\n while q and x-p[q[0]]>=5: best=min(best,i-q.popleft())\n while q and p[q[-1]]>=x: q.pop()\n q.append(i)\nprint(best if best<=n else -1)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "1"
   ],
   [
    "-2 0 2 -2\n",
    "-1"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "-1"
   ],
   [
    "-3 -3 0 2 2\n",
    "-1"
   ]
  ]
 },
 {
  "id": "L36-01",
  "level": 36,
  "title": "Partition into two minimum difference",
  "type": "Advanced dynamic programming",
  "difficulty": "Hard",
  "companies": [],
  "text": "Partition into two minimum difference.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Minimum difference of two subset sums of absolute values",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: partition into two minimum difference.",
   "Track reachable sums."
  ],
  "solution": "Track reachable sums.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=[abs(x) for x in a]; sums={0}\nfor x in b: sums |= {v+x for v in sums}\nprint(min(abs(sum(b)-2*v) for v in sums))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ]
  ]
 },
 {
  "id": "L36-02",
  "level": 36,
  "title": "Maximum nonadjacent circular sum",
  "type": "Advanced dynamic programming",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum nonadjacent circular sum.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Maximum nonadjacent sum on a circle, empty allowed",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum nonadjacent circular sum.",
   "Exclude either first or last."
  ],
  "solution": "Exclude either first or last.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\ndef linear(b):\n p=c=0\n for x in b: p,c=c,max(c,p+x)\n return c\nprint(max(0,a[0]) if n==1 else max(linear(a[:-1]),linear(a[1:])))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "9"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ]
  ]
 },
 {
  "id": "L36-03",
  "level": 36,
  "title": "Longest bitonic subsequence",
  "type": "Advanced dynamic programming",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest bitonic subsequence.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Longest subsequence increasing then decreasing strictly, either side may be empty",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest bitonic subsequence.",
   "Combine increasing and decreasing lengths."
  ],
  "solution": "Combine increasing and decreasing lengths.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nup=[1]*n; down=[1]*n\nfor i in range(n):\n for j in range(i):\n  if a[j]<a[i]: up[i]=max(up[i],up[j]+1)\nfor i in range(n-1,-1,-1):\n for j in range(i+1,n):\n  if a[j]<a[i]: down[i]=max(down[i],down[j]+1)\nprint(max(up[i]+down[i]-1 for i in range(n)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "4"
   ],
   [
    "7\n",
    "1"
   ]
  ]
 },
 {
  "id": "L36-04",
  "level": 36,
  "title": "Longest arithmetic subsequence",
  "type": "Advanced dynamic programming",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest arithmetic subsequence.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Length of longest arithmetic subsequence",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest arithmetic subsequence.",
   "Track length by end index and difference."
  ],
  "solution": "Track length by end index and difference.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nd=[{} for _ in a]; best=1\nfor i in range(n):\n for j in range(i):\n  diff=a[i]-a[j]; d[i][diff]=max(d[i].get(diff,0),d[j].get(diff,1)+1); best=max(best,d[i][diff])\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "3"
   ],
   [
    "7\n",
    "1"
   ]
  ]
 },
 {
  "id": "L36-05",
  "level": 36,
  "title": "Minimum jumps DP",
  "type": "Advanced dynamic programming",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimum jumps DP.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Minimum jumps to last index, jump length at most abs(value), or -1",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum jumps dp.",
   "Relax reachable positions."
  ],
  "solution": "Relax reachable positions.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nd=[n+1]*n; d[0]=0\nfor i in range(n):\n for j in range(i+1,min(n,i+abs(a[i])+1)): d[j]=min(d[j],d[i]+1)\nprint(d[-1] if d[-1]<=n else -1)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ]
  ]
 },
 {
  "id": "L36-06",
  "level": 36,
  "title": "Maximum product subarray",
  "type": "Advanced dynamic programming",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum product subarray.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Maximum product of nonempty contiguous subarray",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum product subarray.",
   "Track both minimum and maximum ending here."
  ],
  "solution": "Track both minimum and maximum ending here.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nhi=lo=best=a[0]\nfor x in a[1:]:\n hi,lo=max(x,hi*x,lo*x),min(x,hi*x,lo*x); best=max(best,hi)\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "60"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ]
  ]
 },
 {
  "id": "L36-07",
  "level": 36,
  "title": "Minimum deletions palindrome",
  "type": "Advanced dynamic programming",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimum deletions palindrome.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Minimum deletions to make a palindrome",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum deletions palindrome.",
   "Use interval DP with rolling storage."
  ],
  "solution": "Use interval DP with rolling storage.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nd=[0]*n\nfor i in range(n-2,-1,-1):\n prev=0\n for j in range(i+1,n):\n  old=d[j]; d[j]=prev if a[i]==a[j] else 1+min(d[j],d[j-1]); prev=old\nprint(d[-1])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "2"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "0"
   ]
  ]
 },
 {
  "id": "L36-08",
  "level": 36,
  "title": "Count increasing subsequences",
  "type": "Advanced dynamic programming",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count increasing subsequences.\nOne line of 1 to 20 integers, each between -10 and 10.\nOutput: Number of nonempty strictly increasing subsequences by index",
  "format": "One line of 1 to 20 integers, each between -10 and 10.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count increasing subsequences.",
   "Count subsequences ending at each index."
  ],
  "solution": "Count subsequences ending at each index.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nd=[1]*n\nfor i in range(n):\n for j in range(i):\n  if a[j]<a[i]: d[i]+=d[j]\nprint(sum(d))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "13"
   ],
   [
    "-2 0 2 -2\n",
    "8"
   ],
   [
    "7\n",
    "1"
   ]
  ]
 },
 {
  "id": "L37-01",
  "level": 37,
  "title": "Subtree sizes bottom up",
  "type": "Tree DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Subtree sizes bottom up.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Subtree sizes in vertex order",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: subtree sizes bottom up.",
   "Accumulate child sizes into parents."
  ],
  "solution": "Accumulate child sizes into parents.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nsz=[1]*n\nfor u in reversed(order[1:]): sz[par[u]]+=sz[u]\nprint(*sz)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "5 3 1 1 1"
   ],
   [
    "3\n0 1\n1 2\n",
    "3 2 1"
   ],
   [
    "1\n",
    "1"
   ]
  ]
 },
 {
  "id": "L37-02",
  "level": 37,
  "title": "Maximum independent set size",
  "type": "Tree DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum independent set size.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Maximum number of pairwise nonadjacent vertices",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum independent set size.",
   "Track take and skip states."
  ],
  "solution": "Track take and skip states.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\ntake=[1]*n; skip=[0]*n\nfor u in reversed(order[1:]):\n p=par[u]; take[p]+=skip[u]; skip[p]+=max(take[u],skip[u])\nprint(max(take[0],skip[0]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "3"
   ],
   [
    "3\n0 1\n1 2\n",
    "2"
   ],
   [
    "1\n",
    "1"
   ]
  ]
 },
 {
  "id": "L37-03",
  "level": 37,
  "title": "Minimum vertex cover",
  "type": "Tree DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimum vertex cover.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Minimum vertices covering every edge",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum vertex cover.",
   "If parent is skipped, child must be taken."
  ],
  "solution": "If parent is skipped, child must be taken.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\ntake=[1]*n; skip=[0]*n\nfor u in reversed(order[1:]):\n p=par[u]; take[p]+=min(take[u],skip[u]); skip[p]+=take[u]\nprint(min(take[0],skip[0]))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "2"
   ],
   [
    "3\n0 1\n1 2\n",
    "1"
   ],
   [
    "1\n",
    "0"
   ]
  ]
 },
 {
  "id": "L37-04",
  "level": 37,
  "title": "Tree diameter",
  "type": "Tree DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Tree diameter.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Diameter in edges",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: tree diameter.",
   "Combine two deepest child branches."
  ],
  "solution": "Combine two deepest child branches.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nh=[0]*n; best=0\nfor u in reversed(order):\n v=sorted((h[x]+1 for x in g[u] if par[x]==u),reverse=True)+[0,0]\n h[u]=v[0]; best=max(best,v[0]+v[1])\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "3"
   ],
   [
    "3\n0 1\n1 2\n",
    "2"
   ],
   [
    "1\n",
    "0"
   ]
  ]
 },
 {
  "id": "L37-05",
  "level": 37,
  "title": "Count root-to-leaf paths",
  "type": "Tree DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count root-to-leaf paths.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Number of root-to-leaf paths",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count root-to-leaf paths.",
   "Sum child path counts."
  ],
  "solution": "Sum child path counts.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nd=[0]*n\nfor u in reversed(order):\n ch=[v for v in g[u] if par[v]==u]; d[u]=sum(d[v] for v in ch) if ch else 1\nprint(d[0])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "3"
   ],
   [
    "3\n0 1\n1 2\n",
    "1"
   ],
   [
    "1\n",
    "1"
   ]
  ]
 },
 {
  "id": "L37-06",
  "level": 37,
  "title": "Maximum matching size",
  "type": "Tree DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum matching size.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Maximum number of vertex-disjoint edges",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum matching size.",
   "Compare matching node to one child versus none."
  ],
  "solution": "Compare matching node to one child versus none.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nfree=[0]*n; best=[0]*n\nfor u in reversed(order):\n ch=[v for v in g[u] if par[v]==u]; free[u]=sum(best[v] for v in ch); best[u]=free[u]\n for v in ch: best[u]=max(best[u],free[u]-best[v]+free[v]+1)\nprint(best[0])\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "2"
   ],
   [
    "3\n0 1\n1 2\n",
    "1"
   ],
   [
    "1\n",
    "0"
   ]
  ]
 },
 {
  "id": "L37-07",
  "level": 37,
  "title": "Sum of all pair distances",
  "type": "Tree DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Sum of all pair distances.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Sum of distances over unordered vertex pairs",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: sum of all pair distances.",
   "Each edge separates two components."
  ],
  "solution": "Each edge separates two components.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\nsz=[1]*n; ans=0\nfor u in reversed(order[1:]):\n ans+=sz[u]*(n-sz[u]); sz[par[u]]+=sz[u]\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "18"
   ],
   [
    "3\n0 1\n1 2\n",
    "4"
   ],
   [
    "1\n",
    "0"
   ]
  ]
 },
 {
  "id": "L37-08",
  "level": 37,
  "title": "Eccentricities",
  "type": "Tree DP",
  "difficulty": "Hard",
  "companies": [],
  "text": "Eccentricities.\nFirst line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.\nOutput: Maximum distance from each vertex",
  "format": "First line n (1 to 100). Next n-1 lines contain undirected edges of a tree, vertices 0 through n-1. Root is 0.",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: eccentricities.",
   "Combine downward and upward paths."
  ],
  "solution": "Combine downward and upward paths.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\ng=[[] for _ in range(n)]\nfor _ in range(n-1):\n u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\npar=[-1]*n; depth=[0]*n; order=[0]\nfor u in order:\n for v in g[u]:\n  if v!=par[u]: par[v]=u; depth[v]=depth[u]+1; order.append(v)\ndown=[0]*n; up=[0]*n\nfor u in reversed(order):\n for v in g[u]:\n  if par[v]==u: down[u]=max(down[u],down[v]+1)\nfor u in order:\n ch=[v for v in g[u] if par[v]==u]\n for v in ch: up[v]=1+max([up[u]]+[down[w]+1 for w in ch if w!=v])\nprint(*(max(down[u],up[u]) for u in range(n)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\n0 1\n0 2\n1 3\n1 4\n",
    "2 2 3 3 3"
   ],
   [
    "3\n0 1\n1 2\n",
    "2 1 2"
   ],
   [
    "1\n",
    "0"
   ]
  ]
 },
 {
  "id": "L38-01",
  "level": 38,
  "title": "Bounding box area",
  "type": "Computational geometry",
  "difficulty": "Hard",
  "companies": [],
  "text": "Bounding box area.\nEach line contains integer coordinates x y of one point (at least one point).\nOutput: Area of axis-aligned bounding box",
  "format": "Each line contains integer coordinates x y of one point (at least one point).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bounding box area.",
   "Find coordinate extremes."
  ],
  "solution": "Find coordinate extremes.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "import sys\na=[tuple(map(int,line.split())) for line in sys.stdin if line.strip()]; n=len(a)\nxs=[x for x,y in a]; ys=[y for x,y in a]\nprint((max(xs)-min(xs))*(max(ys)-min(ys)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "0 0\n3 4\n2 2\n",
    "12"
   ],
   [
    "1 1\n1 1\n",
    "0"
   ],
   [
    "-2 0\n0 2\n2 0\n0 -2\n",
    "16"
   ]
  ]
 },
 {
  "id": "L38-02",
  "level": 38,
  "title": "Bounding box perimeter",
  "type": "Computational geometry",
  "difficulty": "Hard",
  "companies": [],
  "text": "Bounding box perimeter.\nEach line contains integer coordinates x y of one point (at least one point).\nOutput: Perimeter of axis-aligned bounding box",
  "format": "Each line contains integer coordinates x y of one point (at least one point).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: bounding box perimeter.",
   "Add width and height then double."
  ],
  "solution": "Add width and height then double.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "import sys\na=[tuple(map(int,line.split())) for line in sys.stdin if line.strip()]; n=len(a)\nxs=[x for x,y in a]; ys=[y for x,y in a]\nprint(2*(max(xs)-min(xs)+max(ys)-min(ys)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "0 0\n3 4\n2 2\n",
    "14"
   ],
   [
    "1 1\n1 1\n",
    "0"
   ],
   [
    "-2 0\n0 2\n2 0\n0 -2\n",
    "16"
   ]
  ]
 },
 {
  "id": "L38-03",
  "level": 38,
  "title": "Maximum squared distance",
  "type": "Computational geometry",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum squared distance.\nEach line contains integer coordinates x y of one point (at least one point).\nOutput: Maximum squared Euclidean distance between points",
  "format": "Each line contains integer coordinates x y of one point (at least one point).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum squared distance.",
   "Check every pair."
  ],
  "solution": "Check every pair.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "import sys\na=[tuple(map(int,line.split())) for line in sys.stdin if line.strip()]; n=len(a)\nprint(max((x-u)**2+(y-v)**2 for x,y in a for u,v in a))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "0 0\n3 4\n2 2\n",
    "25"
   ],
   [
    "1 1\n1 1\n",
    "0"
   ],
   [
    "-2 0\n0 2\n2 0\n0 -2\n",
    "16"
   ]
  ]
 },
 {
  "id": "L38-04",
  "level": 38,
  "title": "Closest squared distance",
  "type": "Computational geometry",
  "difficulty": "Hard",
  "companies": [],
  "text": "Closest squared distance.\nEach line contains integer coordinates x y of one point (at least one point).\nOutput: Minimum squared distance between distinct indices, -1 if fewer than two",
  "format": "Each line contains integer coordinates x y of one point (at least one point).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: closest squared distance.",
   "Check pairs."
  ],
  "solution": "Check pairs.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "import sys\na=[tuple(map(int,line.split())) for line in sys.stdin if line.strip()]; n=len(a)\nprint(min(((a[i][0]-a[j][0])**2+(a[i][1]-a[j][1])**2 for i in range(n) for j in range(i)),default=-1))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "0 0\n3 4\n2 2\n",
    "5"
   ],
   [
    "1 1\n1 1\n",
    "0"
   ],
   [
    "-2 0\n0 2\n2 0\n0 -2\n",
    "8"
   ]
  ]
 },
 {
  "id": "L38-05",
  "level": 38,
  "title": "Polygon doubled area",
  "type": "Computational geometry",
  "difficulty": "Hard",
  "companies": [],
  "text": "Polygon doubled area.\nEach line contains integer coordinates x y of one point (at least one point).\nOutput: Twice the area of polygon in input order (shoelace absolute value)",
  "format": "Each line contains integer coordinates x y of one point (at least one point).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: polygon doubled area.",
   "Sum cross products of consecutive points."
  ],
  "solution": "Sum cross products of consecutive points.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "import sys\na=[tuple(map(int,line.split())) for line in sys.stdin if line.strip()]; n=len(a)\nprint(abs(sum(a[i][0]*a[(i+1)%n][1]-a[i][1]*a[(i+1)%n][0] for i in range(n))))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "0 0\n3 4\n2 2\n",
    "2"
   ],
   [
    "1 1\n1 1\n",
    "0"
   ],
   [
    "-2 0\n0 2\n2 0\n0 -2\n",
    "16"
   ]
  ]
 },
 {
  "id": "L38-06",
  "level": 38,
  "title": "Distinct points",
  "type": "Computational geometry",
  "difficulty": "Hard",
  "companies": [],
  "text": "Distinct points.\nEach line contains integer coordinates x y of one point (at least one point).\nOutput: Number of distinct coordinate pairs",
  "format": "Each line contains integer coordinates x y of one point (at least one point).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: distinct points.",
   "Use a set of tuples."
  ],
  "solution": "Use a set of tuples.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "import sys\na=[tuple(map(int,line.split())) for line in sys.stdin if line.strip()]; n=len(a)\nprint(len(set(a)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "0 0\n3 4\n2 2\n",
    "3"
   ],
   [
    "1 1\n1 1\n",
    "1"
   ],
   [
    "-2 0\n0 2\n2 0\n0 -2\n",
    "4"
   ]
  ]
 },
 {
  "id": "L38-07",
  "level": 38,
  "title": "Collinear points",
  "type": "Computational geometry",
  "difficulty": "Hard",
  "companies": [],
  "text": "Collinear points.\nEach line contains integer coordinates x y of one point (at least one point).\nOutput: 1 if all points collinear else 0",
  "format": "Each line contains integer coordinates x y of one point (at least one point).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: collinear points.",
   "Use a cross product with two distinct points."
  ],
  "solution": "Use a cross product with two distinct points.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "import sys\na=[tuple(map(int,line.split())) for line in sys.stdin if line.strip()]; n=len(a)\nx,y=a[0]; b=next(((u,v) for u,v in a if (u,v)!=(x,y)),(x,y)); dx=b[0]-x; dy=b[1]-y\nprint(int(all(dx*(v-y)==dy*(u-x) for u,v in a)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "0 0\n3 4\n2 2\n",
    "0"
   ],
   [
    "1 1\n1 1\n",
    "1"
   ],
   [
    "-2 0\n0 2\n2 0\n0 -2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L38-08",
  "level": 38,
  "title": "Manhattan diameter",
  "type": "Computational geometry",
  "difficulty": "Hard",
  "companies": [],
  "text": "Manhattan diameter.\nEach line contains integer coordinates x y of one point (at least one point).\nOutput: Maximum Manhattan distance between points",
  "format": "Each line contains integer coordinates x y of one point (at least one point).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: manhattan diameter.",
   "Compare ranges of x+y and x-y."
  ],
  "solution": "Compare ranges of x+y and x-y.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "import sys\na=[tuple(map(int,line.split())) for line in sys.stdin if line.strip()]; n=len(a)\nprint(max(max(x+y for x,y in a)-min(x+y for x,y in a),max(x-y for x,y in a)-min(x-y for x,y in a)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "0 0\n3 4\n2 2\n",
    "7"
   ],
   [
    "1 1\n1 1\n",
    "0"
   ],
   [
    "-2 0\n0 2\n2 0\n0 -2\n",
    "4"
   ]
  ]
 },
 {
  "id": "L39-01",
  "level": 39,
  "title": "Prime check",
  "type": "Advanced number theory",
  "difficulty": "Hard",
  "companies": [],
  "text": "Prime check.\nOne integer n (1 to 10000).\nOutput: 1 if prime else 0",
  "format": "One integer n (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: prime check.",
   "Test divisors up to square root."
  ],
  "solution": "Test divisors up to square root.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nimport math\nprint(int(n>=2 and all(n%i for i in range(2,math.isqrt(n)+1))))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "0"
   ],
   [
    "1\n",
    "0"
   ],
   [
    "25\n",
    "0"
   ]
  ]
 },
 {
  "id": "L39-02",
  "level": 39,
  "title": "Prime factorization",
  "type": "Advanced number theory",
  "difficulty": "Hard",
  "companies": [],
  "text": "Prime factorization.\nOne integer n (1 to 10000).\nOutput: Prime factors ascending with multiplicity, empty for 1",
  "format": "One integer n (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: prime factorization.",
   "Divide out each factor."
  ],
  "solution": "Divide out each factor.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nx=n; p=2; out=[]\nwhile p*p<=x:\n while x%p==0: out.append(p); x//=p\n p+=1\nif x>1: out.append(x)\nprint(*out)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "2 2 3"
   ],
   [
    "1\n",
    ""
   ],
   [
    "25\n",
    "5 5"
   ]
  ]
 },
 {
  "id": "L39-03",
  "level": 39,
  "title": "Euler totient",
  "type": "Advanced number theory",
  "difficulty": "Hard",
  "companies": [],
  "text": "Euler totient.\nOne integer n (1 to 10000).\nOutput: Count integers from 1 through n coprime to n",
  "format": "One integer n (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: euler totient.",
   "Apply each distinct prime factor."
  ],
  "solution": "Apply each distinct prime factor.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nx=n; ans=n; p=2\nwhile p*p<=x:\n if x%p==0:\n  ans-=ans//p\n  while x%p==0: x//=p\n p+=1\nif x>1: ans-=ans//x\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "4"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "25\n",
    "20"
   ]
  ]
 },
 {
  "id": "L39-04",
  "level": 39,
  "title": "Sum of divisors",
  "type": "Advanced number theory",
  "difficulty": "Hard",
  "companies": [],
  "text": "Sum of divisors.\nOne integer n (1 to 10000).\nOutput: Sum of positive divisors",
  "format": "One integer n (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: sum of divisors.",
   "Enumerate divisors."
  ],
  "solution": "Enumerate divisors.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nprint(sum(i for i in range(1,n+1) if n%i==0))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "28"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "25\n",
    "31"
   ]
  ]
 },
 {
  "id": "L39-05",
  "level": 39,
  "title": "Count primes up to n",
  "type": "Advanced number theory",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count primes up to n.\nOne integer n (1 to 10000).\nOutput: Number of primes at most n",
  "format": "One integer n (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count primes up to n.",
   "Use the sieve of Eratosthenes."
  ],
  "solution": "Use the sieve of Eratosthenes.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\np=[True]*(n+1); p[0]=False\nif n>=1: p[1]=False\nfor i in range(2,n+1):\n if p[i]:\n  for j in range(i*i,n+1,i): p[j]=False\nprint(sum(p))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "5"
   ],
   [
    "1\n",
    "0"
   ],
   [
    "25\n",
    "9"
   ]
  ]
 },
 {
  "id": "L39-06",
  "level": 39,
  "title": "Number of divisors",
  "type": "Advanced number theory",
  "difficulty": "Hard",
  "companies": [],
  "text": "Number of divisors.\nOne integer n (1 to 10000).\nOutput: Number of positive divisors",
  "format": "One integer n (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: number of divisors.",
   "Multiply exponent plus one for each prime factor."
  ],
  "solution": "Multiply exponent plus one for each prime factor.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nx=n; ans=1; p=2\nwhile p*p<=x:\n k=0\n while x%p==0: x//=p; k+=1\n ans*=k+1; p+=1\nif x>1: ans*=2\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "6"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "25\n",
    "3"
   ]
  ]
 },
 {
  "id": "L39-07",
  "level": 39,
  "title": "Modular factorial",
  "type": "Advanced number theory",
  "difficulty": "Hard",
  "companies": [],
  "text": "Modular factorial.\nOne integer n (1 to 10000).\nOutput: n factorial modulo 1000000007",
  "format": "One integer n (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: modular factorial.",
   "Reduce after each multiplication."
  ],
  "solution": "Reduce after each multiplication.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nv=1\nfor i in range(2,n+1): v=v*i%1000000007\nprint(v)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "479001600"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "25\n",
    "440732388"
   ]
  ]
 },
 {
  "id": "L39-08",
  "level": 39,
  "title": "Perfect square check",
  "type": "Advanced number theory",
  "difficulty": "Hard",
  "companies": [],
  "text": "Perfect square check.\nOne integer n (1 to 10000).\nOutput: 1 if perfect square else 0",
  "format": "One integer n (1 to 10000).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: perfect square check.",
   "Use integer square root."
  ],
  "solution": "Use integer square root.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input())\nimport math\nprint(int(math.isqrt(n)**2==n))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "12\n",
    "0"
   ],
   [
    "1\n",
    "1"
   ],
   [
    "25\n",
    "1"
   ]
  ]
 },
 {
  "id": "L40-01",
  "level": 40,
  "title": "Maximum subarray with indices",
  "type": "Mixed interview practice",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum subarray with indices.\nOne line of space-separated integers (at least one).\nOutput: Maximum nonempty subarray sum and inclusive zero-based endpoints",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum subarray with indices.",
   "Use Kadane, keeping first best on ties."
  ],
  "solution": "Use Kadane, keeping first best on ties.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nbest=a[0]; cur=a[0]; start=left=0; L=R=0\nfor i in range(1,n):\n if a[i]>cur+a[i]: cur=a[i]; start=i\n else: cur+=a[i]\n if cur>best: best=cur; L=start; R=i\nprint(best,L,R)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "14 0 4"
   ],
   [
    "-2 0 2 -2\n",
    "2 1 2"
   ],
   [
    "7\n",
    "7 0 0"
   ],
   [
    "0\n",
    "0 0 0"
   ],
   [
    "-3 -3 0 2 2\n",
    "4 2 4"
   ]
  ]
 },
 {
  "id": "L40-02",
  "level": 40,
  "title": "Longest subarray sum zero",
  "type": "Mixed interview practice",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest subarray sum zero.\nOne line of space-separated integers (at least one).\nOutput: Length of longest zero-sum subarray",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest subarray sum zero.",
   "Store earliest prefix positions."
  ],
  "solution": "Store earliest prefix positions.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\np=best=0; first={0:-1}\nfor i,x in enumerate(a):\n p+=x\n if p in first: best=max(best,i-first[p])\n else: first[p]=i\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "0"
   ],
   [
    "-2 0 2 -2\n",
    "3"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L40-03",
  "level": 40,
  "title": "Count inversions",
  "type": "Mixed interview practice",
  "difficulty": "Hard",
  "companies": [],
  "text": "Count inversions.\nOne line of space-separated integers (at least one).\nOutput: Number of inversions",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: count inversions.",
   "Count pairs with earlier value greater (quadratic baseline)."
  ],
  "solution": "Count pairs with earlier value greater (quadratic baseline).",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nprint(sum(a[i]>a[j] for i in range(n) for j in range(i+1,n)))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "0"
   ]
  ]
 },
 {
  "id": "L40-04",
  "level": 40,
  "title": "Minimum window with all distinct values",
  "type": "Mixed interview practice",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimum window with all distinct values.\nOne line of space-separated integers (at least one).\nOutput: Shortest contiguous window containing every distinct value",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum window with all distinct values.",
   "Expand and shrink with frequencies."
  ],
  "solution": "Expand and shrink with frequencies.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nfrom collections import Counter\nneed=len(set(a)); c=Counter(); l=0; best=n\nfor r,x in enumerate(a):\n c[x]+=1\n while len(c)==need:\n  best=min(best,r-l+1); c[a[l]]-=1\n  if not c[a[l]]: del c[a[l]]\n  l+=1\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "5"
   ],
   [
    "-2 0 2 -2\n",
    "3"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "3"
   ]
  ]
 },
 {
  "id": "L40-05",
  "level": 40,
  "title": "Longest consecutive sequence length",
  "type": "Mixed interview practice",
  "difficulty": "Hard",
  "companies": [],
  "text": "Longest consecutive sequence length.\nOne line of space-separated integers (at least one).\nOutput: Length of longest consecutive integer sequence",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: longest consecutive sequence length.",
   "Start only at sequence beginnings."
  ],
  "solution": "Start only at sequence beginnings.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nb=set(a); best=0\nfor x in b:\n if x-1 not in b:\n  y=x\n  while y in b: y+=1\n  best=max(best,y-x)\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "3"
   ],
   [
    "-2 0 2 -2\n",
    "1"
   ],
   [
    "7\n",
    "1"
   ],
   [
    "0\n",
    "1"
   ],
   [
    "-3 -3 0 2 2\n",
    "1"
   ]
  ]
 },
 {
  "id": "L40-06",
  "level": 40,
  "title": "Maximum subarray XOR",
  "type": "Mixed interview practice",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum subarray XOR.\nOne line of space-separated integers (at least one).\nOutput: Maximum XOR of nonempty contiguous subarray, values treated as Python signed integers",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum subarray xor.",
   "Enumerate ranges (quadratic baseline)."
  ],
  "solution": "Enumerate ranges (quadratic baseline).",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nbest=None\nfor i in range(n):\n v=0\n for x in a[i:]: v^=x; best=v if best is None else max(best,v)\nprint(best)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "7"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "2"
   ]
  ]
 },
 {
  "id": "L40-07",
  "level": 40,
  "title": "Minimum cost to connect piles",
  "type": "Mixed interview practice",
  "difficulty": "Hard",
  "companies": [],
  "text": "Minimum cost to connect piles.\nOne line of space-separated integers (at least one).\nOutput: Minimum cost to merge absolute pile sizes, cost sum per merge",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: minimum cost to connect piles.",
   "Greedily merge two smallest."
  ],
  "solution": "Greedily merge two smallest.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nimport heapq\nh=[abs(x) for x in a]; heapq.heapify(h); ans=0\nwhile len(h)>1:\n x=heapq.heappop(h)+heapq.heappop(h); ans+=x; heapq.heappush(h,x)\nprint(ans)\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "30"
   ],
   [
    "-2 0 2 -2\n",
    "12"
   ],
   [
    "7\n",
    "0"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "22"
   ]
  ]
 },
 {
  "id": "L40-08",
  "level": 40,
  "title": "Maximum circular subarray sum",
  "type": "Mixed interview practice",
  "difficulty": "Hard",
  "companies": [],
  "text": "Maximum circular subarray sum.\nOne line of space-separated integers (at least one).\nOutput: Maximum nonempty circular subarray sum",
  "format": "One line of space-separated integers (at least one).",
  "explain": "Example input and output are shown below.",
  "hints": [
   "Identify the required result: maximum circular subarray sum.",
   "Compare ordinary maximum with total minus minimum subarray."
  ],
  "solution": "Compare ordinary maximum with total minus minimum subarray.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); n=len(a)\nbest=cur=a[0]; low=mn=a[0]\nfor x in a[1:]:\n cur=max(x,cur+x); best=max(best,cur); mn=min(x,mn+x); low=min(low,mn)\nprint(best if best<0 else max(best,sum(a)-low))\n",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 1 4 1 5\n",
    "14"
   ],
   [
    "-2 0 2 -2\n",
    "2"
   ],
   [
    "7\n",
    "7"
   ],
   [
    "0\n",
    "0"
   ],
   [
    "-3 -3 0 2 2\n",
    "4"
   ]
  ]
 }
];

const COURSE = [
 {
  "concept": "Variables store values; input reads text and int converts it to a whole number. A list holds several values.",
  "walk": "For input 2 3 5, start total at 0, add 2, then 3, then 5. Print 10.",
  "code": "a = list(map(int, input().split()))\ntotal = 0\nfor x in a:\n    total += x\nprint(total)",
  "complexity": "O(n) time, O(1) extra space excluding input."
 },
 {
  "concept": "A loop repeats work. range(n) produces 0 through n-1; a loop can also visit each item.",
  "walk": "For factorial 4, start at 1 and multiply by 1, 2, 3, 4 to get 24.",
  "code": "n = int(input())\nresult = 1\nfor i in range(1, n + 1):\n    result *= i\nprint(result)",
  "complexity": "O(n) time, O(1) extra space."
 },
 {
  "concept": "Divisibility means a remainder of zero. The Euclidean algorithm finds the greatest common divisor (GCD).",
  "walk": "For 18 and 12, replace the pair with 12 and 6, then 6 and 0. The GCD is 6.",
  "code": "a, b = map(int, input().split())\na, b = abs(a), abs(b)\nwhile b:\n    a, b = b, a % b\nprint(a)",
  "complexity": "O(log min(a,b)) divisions for positive inputs, O(1) space."
 },
 {
  "concept": "An array or Python list stores items in order. Index 0 is the first item; a prefix sum stores totals up to a position.",
  "walk": "For [2, 4, 1], prefix totals with an initial zero are [0, 2, 6, 7]. The sum from index 1 through 2 is 7 - 2 = 5.",
  "code": "a = list(map(int, input().split()))\np = [0]\nfor x in a:\n    p.append(p[-1] + x)\nprint(p)",
  "complexity": "O(n) time and O(n) space."
 },
 {
  "concept": "A string is a sequence of characters. Compare characters by index or iterate over them.",
  "walk": "For 'level', compare the first and last characters, then the second and fourth. All match.",
  "code": "s = input()\nleft, right = 0, len(s) - 1\nok = True\nwhile left < right:\n    if s[left] != s[right]:\n        ok = False\n        break\n    left += 1\n    right -= 1\nprint(ok)",
  "complexity": "O(n) time, O(1) extra space."
 },
 {
  "concept": "Linear search checks items one by one. Binary search halves a sorted search interval.",
  "walk": "In [1, 3, 5, 7, 9], searching for 7 first checks 5, then checks 7 in the right half.",
  "code": "a = list(map(int, input().split()))\ntarget = int(input())\nlo, hi = 0, len(a) - 1\nans = -1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if a[mid] == target:\n        ans = mid\n        break\n    if a[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nprint(ans)",
  "complexity": "O(log n) time for sorted input, O(1) extra space."
 },
 {
  "concept": "Sorting puts values in order. Merge sort splits the list and combines sorted halves.",
  "walk": "[4, 1, 3, 2] splits into [4, 1] and [3, 2], then [1, 4] and [2, 3], then [1, 2, 3, 4].",
  "code": "def merge_sort(a):\n    if len(a) <= 1:\n        return a\n    m = len(a) // 2\n    l, r = merge_sort(a[:m]), merge_sort(a[m:])\n    i = j = 0\n    out = []\n    while i < len(l) and j < len(r):\n        if l[i] <= r[j]:\n            out.append(l[i]); i += 1\n        else:\n            out.append(r[j]); j += 1\n    return out + l[i:] + r[j:]\nprint(merge_sort(list(map(int, input().split()))))",
  "complexity": "O(n log n) time, O(n) auxiliary space."
 },
 {
  "concept": "A dictionary maps keys to values; a set stores distinct items. Use them for fast lookup and counting.",
  "walk": "For [2, 1, 2], counts become {2: 2, 1: 1}. Increment the count each time a value appears.",
  "code": "a = list(map(int, input().split()))\ncount = {}\nfor x in a:\n    count[x] = count.get(x, 0) + 1\nprint(count)",
  "complexity": "O(n) expected time, O(n) space."
 },
 {
  "concept": "Two pointers move through a sequence. On a sorted array, compare the sum at both ends with the target.",
  "walk": "For [1, 2, 4, 6] and target 8, 1+6 is too small, so move left to 2. Now 2+6 is 8.",
  "code": "a = list(map(int, input().split()))\ntarget = int(input())\nl, r = 0, len(a) - 1\nfound = False\nwhile l < r:\n    s = a[l] + a[r]\n    if s == target:\n        found = True; break\n    if s < target:\n        l += 1\n    else:\n        r -= 1\nprint(found)",
  "complexity": "O(n) time, O(1) extra space; array must be sorted."
 },
 {
  "concept": "A sliding window tracks a contiguous segment. For a fixed length k, remove the outgoing item and add the incoming item.",
  "walk": "For [2, 1, 5, 3] with k=2, window sums are 3, 6 and 8. The maximum is 8.",
  "code": "a = list(map(int, input().split()))\nk = int(input())\nwindow = sum(a[:k])\nbest = window\nfor i in range(k, len(a)):\n    window += a[i] - a[i-k]\n    best = max(best, window)\nprint(best)",
  "complexity": "O(n) time, O(1) extra space for 1 <= k <= n."
 },
 {
  "concept": "Recursion solves a smaller version of the same problem. A base case stops the calls.",
  "walk": "For sum([3, 5, 2]), compute 3 + sum([5, 2]), then 5 + sum([2]), then 2 + 0. The result is 10.",
  "code": "def total(a, i):\n    if i == len(a):\n        return 0\n    return a[i] + total(a, i + 1)\na = list(map(int, input().split()))\nprint(total(a, 0))",
  "complexity": "O(n) time and O(n) call stack; Python has a recursion limit."
 },
 {
  "concept": "A linked list stores values in nodes, each pointing to the next node. Reversing changes links, not values.",
  "walk": "For 1 -> 2 -> 3, save the next node, point the current node backward, then advance. The new head is 3.",
  "code": "class Node:\n    def __init__(self, value, nxt=None):\n        self.value, self.next = value, nxt\nhead = None\nfor x in reversed(list(map(int, input().split()))):\n    head = Node(x, head)\nprev, cur = None, head\nwhile cur:\n    nxt = cur.next\n    cur.next = prev\n    prev, cur = cur, nxt\nresult = []\nwhile prev:\n    result.append(prev.value)\n    prev = prev.next\nprint(*result)",
  "complexity": "O(n) time, O(1) extra space for reversal itself."
 },
 {
  "concept": "A stack is last in, first out. A monotonic stack keeps values or indices in order to find nearby greater or smaller elements.",
  "walk": "For [2, 1, 3], when 3 arrives it resolves the next greater value for both 1 and 2.",
  "code": "a = list(map(int, input().split()))\nans = [-1] * len(a)\nst = []\nfor i, x in enumerate(a):\n    while st and a[st[-1]] < x:\n        ans[st.pop()] = x\n    st.append(i)\nprint(*ans)",
  "complexity": "O(n) time and O(n) space; each index is pushed and popped at most once."
 },
 {
  "concept": "A queue is first in, first out. A deque supports operations at both ends efficiently.",
  "walk": "For window maxima of [1, 3, 2, 4] with k=2, the maxima are 3, 3, 4. Keep candidate indices in decreasing value order.",
  "code": "from collections import deque\na = list(map(int, input().split()))\nk = int(input())\nq = deque()\nout = []\nfor i, x in enumerate(a):\n    while q and q[0] <= i-k:\n        q.popleft()\n    while q and a[q[-1]] <= x:\n        q.pop()\n    q.append(i)\n    if i >= k-1:\n        out.append(a[q[0]])\nprint(*out)",
  "complexity": "O(n) time and O(k) auxiliary space for valid k."
 },
 {
  "concept": "Binary search on the answer works when feasibility changes in one direction. Define a yes/no test for a candidate.",
  "walk": "For minimum speed to finish piles [3, 6] in 3 hours, speed 3 needs 1+2 hours; speed 2 needs 2+3. The answer is 3.",
  "code": "piles = list(map(int, input().split()))\nh = int(input())\nlo, hi = 1, max(piles)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    hours = sum((p + mid - 1) // mid for p in piles)\n    if hours <= h:\n        hi = mid\n    else:\n        lo = mid + 1\nprint(lo)",
  "complexity": "O(n log M) time, O(1) extra space; assumes a feasible h and positive piles."
 },
 {
  "concept": "A binary tree has a root and at most two children per node. Recursion can combine results from subtrees.",
  "walk": "A root with two leaf children has height 2 when height counts nodes. Each leaf returns 1, then the root returns 2.",
  "code": "class Node:\n    def __init__(self, v, left=None, right=None):\n        self.v, self.left, self.right = v, left, right\nroot = Node(1, Node(2), Node(3))\ndef height(node):\n    if node is None:\n        return 0\n    return 1 + max(height(node.left), height(node.right))\nprint(height(root))",
  "complexity": "O(n) time, O(h) call stack for tree height h."
 },
 {
  "concept": "In a binary search tree, smaller keys go left and larger keys go right. Inorder traversal visits keys in sorted order.",
  "walk": "At root 5, searching for 3 moves left. Searching for 8 moves right. Each comparison discards one subtree.",
  "code": "class Node:\n    def __init__(self, v):\n        self.v, self.left, self.right = v, None, None\nroot = Node(5); root.left = Node(3); root.right = Node(8)\ntarget = int(input())\ncur = root\nwhile cur and cur.v != target:\n    cur = cur.left if target < cur.v else cur.right\nprint(cur is not None)",
  "complexity": "O(h) time and O(1) extra space; an unbalanced tree may have h=n."
 },
 {
  "concept": "A heap is a priority queue. In a min-heap, the smallest item is at the top; Python provides heapq.",
  "walk": "Insert 4, 1, 3. Removing the minimum returns 1, then 3, then 4.",
  "code": "import heapq\na = list(map(int, input().split()))\nheapq.heapify(a)\nout = []\nwhile a:\n    out.append(heapq.heappop(a))\nprint(*out)",
  "complexity": "O(n log n) time for all removals, O(n) space including output."
 },
 {
  "concept": "A greedy algorithm makes a locally best choice. It needs a reason that the choice is safe.",
  "walk": "To select the most non-overlapping intervals, take the one ending earliest, then repeat with intervals starting at or after its end.",
  "code": "n = int(input())\nintervals = [tuple(map(int, input().split())) for _ in range(n)]\nintervals.sort(key=lambda x: x[1])\nend = float('-inf')\ncount = 0\nfor start, finish in intervals:\n    if start >= end:\n        count += 1\n        end = finish\nprint(count)",
  "complexity": "O(n log n) time for sorting; O(n) input storage. Assumes compatible endpoints may touch."
 },
 {
  "concept": "Backtracking explores choices, then undoes each choice to try another. Prune branches that cannot work.",
  "walk": "For [1, 2], choose or skip each element. The subsets are [], [1], [2], [1, 2].",
  "code": "a = list(map(int, input().split()))\npath = []\ndef visit(i):\n    if i == len(a):\n        print(path)\n        return\n    visit(i + 1)\n    path.append(a[i])\n    visit(i + 1)\n    path.pop()\nvisit(0)",
  "complexity": "O(n 2^n) time including printing, O(n) recursion space."
 },
 {
  "concept": "A graph contains vertices and edges. An adjacency list stores the neighbors of each vertex.",
  "walk": "For edges 0-1 and 1-2, undirected degrees are [1, 2, 1]. Each edge contributes to two degrees.",
  "code": "n, m = map(int, input().split())\ng = [[] for _ in range(n)]\nfor _ in range(m):\n    u, v = map(int, input().split())\n    g[u].append(v); g[v].append(u)\nprint(*(len(row) for row in g))",
  "complexity": "O(V+E) time and space for adjacency lists."
 },
 {
  "concept": "Breadth-first search (BFS) explores vertices in layers using a queue. In an unweighted graph it finds shortest edge counts.",
  "walk": "With edges 0-1, 0-2, 2-3, distances from 0 are [0, 1, 1, 2].",
  "code": "from collections import deque\nn, m = map(int, input().split())\ng = [[] for _ in range(n)]\nfor _ in range(m):\n    u, v = map(int, input().split())\n    g[u].append(v); g[v].append(u)\nd = [-1] * n\nd[0] = 0\nq = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in g[u]:\n        if d[v] == -1:\n            d[v] = d[u] + 1\n            q.append(v)\nprint(*d)",
  "complexity": "O(V+E) time, O(V+E) including graph storage."
 },
 {
  "concept": "Depth-first search (DFS) explores one branch before returning. Mark visited vertices to avoid cycles.",
  "walk": "Starting at 0 with edges 0-1 and 1-2, DFS can visit 0, then 1, then 2. A visited set prevents returning forever.",
  "code": "n, m = map(int, input().split())\ng = [[] for _ in range(n)]\nfor _ in range(m):\n    u, v = map(int, input().split())\n    g[u].append(v); g[v].append(u)\nseen = set()\nst = [0]\nwhile st:\n    u = st.pop()\n    if u in seen:\n        continue\n    seen.add(u)\n    st.extend(g[u])\nprint(*sorted(seen))",
  "complexity": "O(V+E) traversal; sorting output adds O(V log V)."
 },
 {
  "concept": "Disjoint set union (DSU) tracks groups. Find returns a representative; union merges two groups.",
  "walk": "Initially 0, 1, 2 are separate. Union(0,1) joins them. Union(1,2) joins all three.",
  "code": "n, m = map(int, input().split())\nparent = list(range(n))\nsize = [1] * n\ndef find(x):\n    while x != parent[x]:\n        parent[x] = parent[parent[x]]\n        x = parent[x]\n    return x\ncount = n\nfor _ in range(m):\n    a, b = map(int, input().split())\n    a, b = find(a), find(b)\n    if a != b:\n        if size[a] < size[b]:\n            a, b = b, a\n        parent[b] = a\n        size[a] += size[b]\n        count -= 1\nprint(count)",
  "complexity": "Near O(1) amortized per union/find with path compression and union by size; O(V) space."
 },
 {
  "concept": "Topological sorting orders a directed acyclic graph so every edge goes forward. Kahn's algorithm repeatedly removes zero-indegree vertices.",
  "walk": "For edges 0->1 and 1->2, indegrees are [0, 1, 1]. Remove 0, then 1, then 2.",
  "code": "from collections import deque\nn, m = map(int, input().split())\ng = [[] for _ in range(n)]\ndeg = [0] * n\nfor _ in range(m):\n    u, v = map(int, input().split())\n    g[u].append(v); deg[v] += 1\nq = deque(i for i in range(n) if deg[i] == 0)\nout = []\nwhile q:\n    u = q.popleft(); out.append(u)\n    for v in g[u]:\n        deg[v] -= 1\n        if deg[v] == 0:\n            q.append(v)\nprint(*out) if len(out) == n else print('Cycle')",
  "complexity": "O(V+E) time and space."
 },
 {
  "concept": "Dynamic programming (DP) stores answers to smaller overlapping problems. Define the state, base cases and transition.",
  "walk": "For stairs with steps of 1 or 2, ways[0]=1, ways[1]=1, ways[2]=2, ways[3]=3. Each answer adds the previous two.",
  "code": "n = int(input())\na, b = 1, 1\nfor _ in range(2, n + 1):\n    a, b = b, a + b\nprint(1 if n == 0 else b)",
  "complexity": "O(n) time, O(1) space for nonnegative n."
 },
 {
  "concept": "Two-dimensional DP uses two state variables. Longest common subsequence (LCS) compares prefixes of two strings.",
  "walk": "For 'ab' and 'acb', the best common subsequence is 'ab', length 2. Matching characters extend a smaller prefix answer.",
  "code": "a, b = input(), input()\ndp = [[0] * (len(b)+1) for _ in range(len(a)+1)]\nfor i in range(1, len(a)+1):\n    for j in range(1, len(b)+1):\n        if a[i-1] == b[j-1]:\n            dp[i][j] = 1 + dp[i-1][j-1]\n        else:\n            dp[i][j] = max(dp[i-1][j], dp[i][j-1])\nprint(dp[-1][-1])",
  "complexity": "O(mn) time and space for strings of lengths m and n."
 },
 {
  "concept": "A trie stores strings as paths of characters, sharing common prefixes. Mark the end of a word separately from a prefix.",
  "walk": "Insert 'cat' and 'car': both share c->a, then branch to t and r. The trie has five nodes including the root.",
  "code": "words = input().split()\nroot = {}\ncount = 1\nfor word in words:\n    node = root\n    for ch in word:\n        if ch not in node:\n            node[ch] = {}\n            count += 1\n        node = node[ch]\nprint(count)",
  "complexity": "O(total characters) expected time and space; counts nodes including root."
 },
 {
  "concept": "Bit manipulation works on binary digits. XOR returns 1 where bits differ; x XOR x is 0.",
  "walk": "For [4, 2, 4], XOR all values: 4 XOR 2 XOR 4 = 2. Equal pairs cancel.",
  "code": "a = list(map(int, input().split()))\nx = 0\nfor v in a:\n    x ^= v\nprint(x)",
  "complexity": "O(n) time, O(1) extra space for fixed-width integers."
 },
 {
  "concept": "Prefix and suffix information can answer questions about positions without recomputing everything. A prefix sum plus a frequency map counts target-sum subarrays.",
  "walk": "For [1, -1, 1] and target 0, prefix sums are 0, 1, 0, 1. Equal prefix sums identify zero-sum subarrays: two total.",
  "code": "a = list(map(int, input().split()))\ntarget = int(input())\nseen = {0: 1}\ns = ans = 0\nfor x in a:\n    s += x\n    ans += seen.get(s-target, 0)\n    seen[s] = seen.get(s, 0) + 1\nprint(ans)",
  "complexity": "O(n) expected time, O(n) space."
 },
 {
  "concept": "A segment tree stores aggregates over intervals. A range query combines covered nodes; a point update changes ancestors.",
  "walk": "For [2, 4, 1, 3], the sum of indices 1 through 2 is 4+1=5. Changing index 2 to 5 changes that sum to 9.",
  "code": "a = list(map(int, input().split()))\nn = len(a)\nt = [0] * n + a[:]\nfor i in range(n-1, 0, -1):\n    t[i] = t[2*i] + t[2*i+1]\nl, r = map(int, input().split())\nl += n; r += n  # half-open [l,r)\nans = 0\nwhile l < r:\n    if l & 1:\n        ans += t[l]; l += 1\n    if r & 1:\n        r -= 1; ans += t[r]\n    l //= 2; r //= 2\nprint(ans)",
  "complexity": "O(n) build, O(log n) query or point update, O(n) space."
 },
 {
  "concept": "A Fenwick tree (BIT) supports prefix sums and point additions. It uses the lowest set bit to move between stored blocks.",
  "walk": "Add 2 at index 1 and 4 at index 3. A prefix query through index 3 returns 6. Indices here start at 1.",
  "code": "a = list(map(int, input().split()))\nn = len(a); bit = [0] * (n+1)\ndef add(i, v):\n    while i <= n:\n        bit[i] += v; i += i & -i\ndef prefix(i):\n    s = 0\n    while i > 0:\n        s += bit[i]; i -= i & -i\n    return s\nfor i, x in enumerate(a, 1):\n    add(i, x)\nprint(prefix(n))",
  "complexity": "O(n log n) build by updates, O(log n) per query or update, O(n) space."
 },
 {
  "concept": "String matching finds a pattern inside a text. KMP uses a prefix table to avoid rechecking characters after a mismatch.",
  "walk": "For pattern 'abab', the prefix table is [0, 0, 1, 2]. The final 'ab' is also a prefix, so a mismatch can reuse it.",
  "code": "s = input()\npi = [0] * len(s)\nfor i in range(1, len(s)):\n    j = pi[i-1]\n    while j and s[i] != s[j]:\n        j = pi[j-1]\n    if s[i] == s[j]:\n        j += 1\n    pi[i] = j\nprint(*pi)",
  "complexity": "O(n) time and space for the prefix table."
 },
 {
  "concept": "Weighted graphs assign costs to edges. Dijkstra finds shortest paths with nonnegative weights; Kruskal builds a minimum spanning forest using sorted edges and DSU.",
  "walk": "For edges 0-1 cost 2, 1-2 cost 3, 0-2 cost 9, the shortest path from 0 to 2 costs 5.",
  "code": "import heapq\nn, m = map(int, input().split())\ng = [[] for _ in range(n)]\nfor _ in range(m):\n    u, v, w = map(int, input().split())\n    g[u].append((v,w)); g[v].append((u,w))\nd = [float('inf')] * n; d[0] = 0\nh = [(0, 0)]\nwhile h:\n    cost, u = heapq.heappop(h)\n    if cost != d[u]:\n        continue\n    for v, w in g[u]:\n        if cost + w < d[v]:\n            d[v] = cost + w\n            heapq.heappush(h, (d[v], v))\nprint(*d)",
  "complexity": "O((V+E) log V) time for a simple graph, O(V+E) space; weights must be nonnegative."
 },
 {
  "concept": "A monotonic stack keeps indices in increasing or decreasing value order. When an element breaks the order, pop and resolve earlier elements.",
  "walk": "For [2, 1, 3], next greater indices are [2, 2, -1]. The value 3 resolves both earlier indices.",
  "code": "a = list(map(int, input().split()))\nans = [-1] * len(a); st = []\nfor i, x in enumerate(a):\n    while st and a[st[-1]] < x:\n        ans[st.pop()] = i\n    st.append(i)\nprint(*ans)",
  "complexity": "O(n) time and O(n) space."
 },
 {
  "concept": "Advanced DP combines states with extra constraints. For maximum product subarray, track both the largest and smallest product ending here because negatives swap their roles.",
  "walk": "For [2, -3, -4], the smallest ending product after -3 is -6; multiplying by -4 yields 24, the maximum.",
  "code": "a = list(map(int, input().split()))\nhi = lo = best = a[0]\nfor x in a[1:]:\n    hi, lo = max(x, hi*x, lo*x), min(x, hi*x, lo*x)\n    best = max(best, hi)\nprint(best)",
  "complexity": "O(n) time, O(1) extra space for a nonempty list."
 },
 {
  "concept": "Tree DP combines answers from children. For maximum independent set, track best results when a node is included or excluded.",
  "walk": "For a root with two leaf children, including the root gives 1; excluding it lets you choose both leaves for 2.",
  "code": "class Node:\n    def __init__(self, children=()):\n        self.children = children\nroot = Node([Node(), Node()])\ndef solve(node):\n    take, skip = 1, 0\n    for child in node.children:\n        a, b = solve(child)\n        take += b\n        skip += max(a, b)\n    return take, skip\nprint(max(solve(root)))",
  "complexity": "O(n) time, O(h) recursion stack."
 },
 {
  "concept": "Geometry algorithms use coordinates. The cross product gives orientation: positive, negative or zero for collinear points.",
  "walk": "For A=(0,0), B=(2,0), C=(1,1), the cross product is 2, so C lies to the left of directed AB.",
  "code": "ax, ay = map(int, input().split())\nbx, by = map(int, input().split())\ncx, cy = map(int, input().split())\ncross = (bx-ax)*(cy-ay) - (by-ay)*(cx-ax)\nprint((cross > 0) - (cross < 0))",
  "complexity": "O(1) arithmetic operations, O(1) space."
 },
 {
  "concept": "Number theory studies divisibility and primes. Trial division only needs to check factors up to the square root.",
  "walk": "For 36, divide by 2 twice to get 9, then by 3 twice. The prime factorization is 2^2 * 3^2.",
  "code": "n = int(input())\nfactors = []\nd = 2\nwhile d*d <= n:\n    while n % d == 0:\n        factors.append(d); n //= d\n    d += 1\nif n > 1:\n    factors.append(n)\nprint(*factors)",
  "complexity": "O(sqrt N) trial divisions in the worst case, O(log N) output space; N >= 1."
 },
 {
  "concept": "Mixed problems require choosing a pattern before coding. Identify input size, constraints and the required result; compare a brute force approach with a faster one.",
  "walk": "For maximum subarray sum of [-2, 3, -1, 4], the best ending sums are -2, 3, 2, 6. The best overall is 6.",
  "code": "a = list(map(int, input().split()))\nending = best = a[0]\nfor x in a[1:]:\n    ending = max(x, ending + x)\n    best = max(best, ending)\nprint(best)",
  "complexity": "O(n) time and O(1) extra space for nonempty input."
 }
];
