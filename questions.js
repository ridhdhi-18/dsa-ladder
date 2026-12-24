// DSA Ladder: 40 days, 3 problems per day, Python edition.
const LESSONS = {
 "Programming fundamentals": "Day 1",
 "Loops and patterns": "Day 2",
 "Number theory basics": "Day 3",
 "Arrays fundamentals": "Day 4",
 "Strings fundamentals": "Day 5",
 "Searching": "Day 6",
 "Sorting": "Day 7",
 "Hash maps and sets": "Day 8",
 "Two pointers": "Day 9",
 "Sliding window": "Day 10",
 "Recursion": "Day 11",
 "Linked lists": "Day 12",
 "Stacks": "Day 13",
 "Queues and deques": "Day 14",
 "Binary search on answer": "Day 15",
 "Binary trees": "Day 16",
 "Binary search trees": "Day 17",
 "Heaps and priority queues": "Day 18",
 "Greedy algorithms": "Day 19",
 "Backtracking": "Day 20",
 "Graph fundamentals": "Day 21",
 "Breadth-first search": "Day 22",
 "Depth-first search": "Day 23",
 "Disjoint set union": "Day 24",
 "Topological sorting": "Day 25",
 "Dynamic programming basics": "Day 26",
 "2D dynamic programming": "Day 27",
 "Tries and prefix strings": "Day 28",
 "Bit manipulation": "Day 29",
 "Advanced array techniques": "Day 30",
 "Intervals": "Day 31",
 "Matrix traversal": "Day 32",
 "String matching algorithms": "Day 33",
 "Advanced graph algorithms": "Day 34",
 "Monotonic stacks and queues": "Day 35",
 "Advanced dynamic programming": "Day 36",
 "Tree DP": "Day 37",
 "Design data structures": "Day 38",
 "Advanced number theory": "Day 39",
 "Mixed interview practice": "Day 40"
};
const QUESTIONS = [
 {
  "id": "D01-1",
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
  "id": "D01-2",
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
  "id": "D01-3",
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
  "id": "D02-1",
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
  "id": "D02-2",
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
  "id": "D02-3",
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
  "id": "D03-1",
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
   "Use Euclid’s algorithm."
  ],
  "solution": "Use Euclid’s algorithm.",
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
  "id": "D03-2",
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
  "id": "D03-3",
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
  "id": "D04-1",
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
  "id": "D04-2",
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
  "id": "D04-3",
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
  "id": "D05-1",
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
  "id": "D05-2",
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
  "id": "D05-3",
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
  "id": "D06-1",
  "level": 6,
  "title": "Binary search",
  "type": "Searching",
  "difficulty": "Easy",
  "companies": [],
  "text": "Binary search.\nFirst line: sorted integers in nondecreasing order. Second line: target.\nOutput: Index of any occurrence, or -1 if absent. Tests use distinct values.",
  "format": "First line: sorted integers in nondecreasing order. Second line: target.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Maintain an inclusive search interval and discard half each step.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Maintain an inclusive search interval and discard half each step.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); t=int(input()); l=0; r=len(a)-1; ans=-1\nwhile l<=r:\n m=(l+r)//2\n if a[m]==t: ans=m; break\n if a[m]<t: l=m+1\n else: r=m-1\nprint(ans)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "-3 0 4 8\n4\n",
    "2"
   ],
   [
    "1 3 5\n2\n",
    "-1"
   ],
   [
    "7\n7\n",
    "0"
   ]
  ]
 },
 {
  "id": "D06-2",
  "level": 6,
  "title": "Search insert position",
  "type": "Searching",
  "difficulty": "Medium",
  "companies": [],
  "text": "Search insert position.\nFirst line: sorted distinct integers. Second line: target.\nOutput: Index of target or where it should be inserted to keep order.",
  "format": "First line: sorted distinct integers. Second line: target.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Use a half-open interval and find the first value >= target.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Use a half-open interval and find the first value >= target.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); t=int(input()); l=0; r=len(a)\nwhile l<r:\n m=(l+r)//2\n if a[m]<t: l=m+1\n else: r=m\nprint(l)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "1 3 5 6\n5\n",
    "2"
   ],
   [
    "1 3 5\n2\n",
    "1"
   ],
   [
    "1 3 5\n8\n",
    "3"
   ]
  ]
 },
 {
  "id": "D06-3",
  "level": 6,
  "title": "Search rotated sorted array",
  "type": "Searching",
  "difficulty": "Medium",
  "companies": [],
  "text": "Search rotated sorted array.\nFirst line: distinct integers sorted ascending then rotated. Second line: target.\nOutput: Index of target or -1.",
  "format": "First line: distinct integers sorted ascending then rotated. Second line: target.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "One half is sorted; check whether the target lies inside it.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "One half is sorted; check whether the target lies inside it.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); t=int(input()); l=0; r=len(a)-1; ans=-1\nwhile l<=r:\n m=(l+r)//2\n if a[m]==t: ans=m; break\n if a[l]<=a[m]:\n  if a[l]<=t<a[m]: r=m-1\n  else: l=m+1\n else:\n  if a[m]<t<=a[r]: l=m+1\n  else: r=m-1\nprint(ans)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4 5 6 7 0 1 2\n0\n",
    "4"
   ],
   [
    "4 5 6 7 0 1 2\n3\n",
    "-1"
   ],
   [
    "1\n1\n",
    "0"
   ]
  ]
 },
 {
  "id": "D07-1",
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
  "id": "D07-2",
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
  "id": "D07-3",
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
  "id": "D08-1",
  "level": 8,
  "title": "Two sum",
  "type": "Hash maps and sets",
  "difficulty": "Medium",
  "companies": [],
  "text": "Two sum.\nFirst line: space-separated integers. Second line: target integer. Exactly one pair of distinct indices sums to target.\nOutput: Two zero-based indices i j with i < j, in increasing order.",
  "format": "First line: space-separated integers. Second line: target integer. Exactly one pair of distinct indices sums to target.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Store each value and its index; look for the complement before inserting.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Store each value and its index; look for the complement before inserting.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); target=int(input()); seen={}\nfor j,x in enumerate(a):\n if target-x in seen:\n  print(seen[target-x],j); break\n seen[x]=j",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "2 7 11 15\n9\n",
    "0 1"
   ],
   [
    "3 3\n6\n",
    "0 1"
   ],
   [
    "-1 4 2\n1\n",
    "0 2"
   ]
  ]
 },
 {
  "id": "D08-2",
  "level": 8,
  "title": "Valid anagram",
  "type": "Hash maps and sets",
  "difficulty": "Easy",
  "companies": [],
  "text": "Valid anagram.\nTwo lines of lowercase letters, possibly empty.\nOutput: YES if the strings have the same character counts, otherwise NO.",
  "format": "Two lines of lowercase letters, possibly empty.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Compare character frequency maps.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Compare character frequency maps.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "from collections import Counter\nprint(\"YES\" if Counter(input())==Counter(input()) else \"NO\")",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "anagram\nnagaram\n",
    "YES"
   ],
   [
    "rat\ncar\n",
    "NO"
   ],
   [
    "\n\n",
    "YES"
   ]
  ]
 },
 {
  "id": "D08-3",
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
  "id": "D09-1",
  "level": 9,
  "title": "Valid palindrome ignoring punctuation",
  "type": "Two pointers",
  "difficulty": "Easy",
  "companies": [],
  "text": "Valid palindrome ignoring punctuation.\nOne line of text. Ignore non-alphanumeric characters and letter case.\nOutput: YES if the cleaned text is a palindrome, otherwise NO.",
  "format": "One line of text. Ignore non-alphanumeric characters and letter case.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Move pointers inward after skipping punctuation.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Move pointers inward after skipping punctuation.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input(); a=[c.lower() for c in s if c.isalnum()]\nprint(\"YES\" if a==a[::-1] else \"NO\")",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "A man, a plan, a canal: Panama\n",
    "YES"
   ],
   [
    "race a car\n",
    "NO"
   ],
   [
    "!!!\n",
    "YES"
   ]
  ]
 },
 {
  "id": "D09-2",
  "level": 9,
  "title": "Three sum",
  "type": "Two pointers",
  "difficulty": "Medium",
  "companies": [],
  "text": "Three sum.\nFirst line: space-separated integers.\nOutput: Number of distinct value triplets with sum zero (each triplet uses three different indices).",
  "format": "First line: space-separated integers.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Sort, fix one value, then move two pointers and skip duplicates.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Sort, fix one value, then move two pointers and skip duplicates.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=sorted(map(int,input().split())); count=0\nfor i in range(len(a)-2):\n if i and a[i]==a[i-1]: continue\n l,r=i+1,len(a)-1\n while l<r:\n  s=a[i]+a[l]+a[r]\n  if s<0: l+=1\n  elif s>0: r-=1\n  else:\n   count+=1; x,y=a[l],a[r]\n   while l<r and a[l]==x: l+=1\n   while l<r and a[r]==y: r-=1\nprint(count)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "-1 0 1 2 -1 -4\n",
    "2"
   ],
   [
    "0 0 0 0\n",
    "1"
   ],
   [
    "1 2 3\n",
    "0"
   ]
  ]
 },
 {
  "id": "D09-3",
  "level": 9,
  "title": "Container with most water",
  "type": "Two pointers",
  "difficulty": "Medium",
  "companies": [],
  "text": "Container with most water.\nOne line of nonnegative heights.\nOutput: Maximum area between two vertical lines and the x-axis.",
  "format": "One line of nonnegative heights.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Move the shorter side; moving the taller side cannot improve the current area.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Move the shorter side; moving the taller side cannot improve the current area.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); l=0; r=len(a)-1; best=0\nwhile l<r:\n best=max(best,(r-l)*min(a[l],a[r]))\n if a[l]<=a[r]: l+=1\n else: r-=1\nprint(best)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "1 8 6 2 5 4 8 3 7\n",
    "49"
   ],
   [
    "1 1\n",
    "1"
   ],
   [
    "0 2 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "D10-1",
  "level": 10,
  "title": "Maximum sum of k consecutive elements",
  "type": "Sliding window",
  "difficulty": "Easy",
  "companies": [],
  "text": "Maximum sum of k consecutive elements.\nFirst line: space-separated integers. Second line k, 1 <= k <= length.\nOutput: Maximum sum of a contiguous window of length k.",
  "format": "First line: space-separated integers. Second line k, 1 <= k <= length.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Add the incoming value and subtract the outgoing value.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Add the incoming value and subtract the outgoing value.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); k=int(input()); s=sum(a[:k]); best=s\nfor i in range(k,len(a)):\n s+=a[i]-a[i-k]; best=max(best,s)\nprint(best)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "2 1 5 1 3 2\n3\n",
    "9"
   ],
   [
    "-4 -2 -5\n2\n",
    "-6"
   ],
   [
    "7\n1\n",
    "7"
   ]
  ]
 },
 {
  "id": "D10-2",
  "level": 10,
  "title": "Longest substring without repeats",
  "type": "Sliding window",
  "difficulty": "Medium",
  "companies": [],
  "text": "Longest substring without repeats.\nOne line of lowercase letters, possibly empty.\nOutput: Length of the longest contiguous substring with no repeated character.",
  "format": "One line of lowercase letters, possibly empty.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Track last positions and move the left edge past a repeated character.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Track last positions and move the left edge past a repeated character.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input(); seen={}; l=0; best=0\nfor r,c in enumerate(s):\n if c in seen: l=max(l,seen[c]+1)\n seen[c]=r; best=max(best,r-l+1)\nprint(best)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abcabcbb\n",
    "3"
   ],
   [
    "bbbbb\n",
    "1"
   ],
   [
    "\n",
    "0"
   ]
  ]
 },
 {
  "id": "D10-3",
  "level": 10,
  "title": "Minimum size subarray sum",
  "type": "Sliding window",
  "difficulty": "Medium",
  "companies": [],
  "text": "Minimum size subarray sum.\nFirst line: positive integers. Second line: positive target.\nOutput: Minimum length of a contiguous subarray with sum >= target, or 0 if none.",
  "format": "First line: positive integers. Second line: positive target.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Because values are positive, shrink the window while its sum meets the target.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Because values are positive, shrink the window while its sum meets the target.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); target=int(input()); l=0; s=0; best=len(a)+1\nfor r,x in enumerate(a):\n s+=x\n while s>=target:\n  best=min(best,r-l+1); s-=a[l]; l+=1\nprint(0 if best>len(a) else best)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "2 3 1 2 4 3\n7\n",
    "2"
   ],
   [
    "1 1 1\n5\n",
    "0"
   ],
   [
    "5\n5\n",
    "1"
   ]
  ]
 },
 {
  "id": "D11-1",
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
  "id": "D11-2",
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
  "id": "D11-3",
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
  "id": "D12-1",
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
  "id": "D12-2",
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
  "id": "D12-3",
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
  "id": "D13-1",
  "level": 13,
  "title": "Valid parentheses",
  "type": "Stacks",
  "difficulty": "Easy",
  "companies": [],
  "text": "Valid parentheses.\nOne line containing only ()[]{} characters, possibly empty.\nOutput: YES if brackets are balanced and properly nested, otherwise NO.",
  "format": "One line containing only ()[]{} characters, possibly empty.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Push opening brackets and match each closing bracket with the stack top.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Push opening brackets and match each closing bracket with the stack top.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input(); st=[]; pairs={\")\":\"(\",\"]\":\"[\",\"}\":\"{\"}; ok=True\nfor c in s:\n if c in \"([{\": st.append(c)\n elif not st or st.pop()!=pairs[c]: ok=False; break\nprint(\"YES\" if ok and not st else \"NO\")",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "([])\n",
    "YES"
   ],
   [
    "(]\n",
    "NO"
   ],
   [
    "\n",
    "YES"
   ]
  ]
 },
 {
  "id": "D13-2",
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
  "id": "D13-3",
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
  "id": "D14-1",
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
  "id": "D14-2",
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
  "id": "D14-3",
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
  "id": "D15-1",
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
  "id": "D15-2",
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
  "id": "D15-3",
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
  "id": "D16-1",
  "level": 16,
  "title": "Binary tree traversals",
  "type": "Binary trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "Binary tree traversals.\nFirst line n (1 to 100). Next n lines give value left right for nodes 0 to n-1 in order. Children are node indices or -1. Input is a valid binary tree rooted at node 0.\nOutput: Three lines: preorder, inorder, postorder values.",
  "format": "First line n (1 to 100). Next n lines give value left right for nodes 0 to n-1 in order. Children are node indices or -1. Input is a valid binary tree rooted at node 0.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Visit before, between or after the two child calls.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Visit before, between or after the two child calls.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input()); nodes=[tuple(map(int,input().split())) for _ in range(n)]\npre=[]; ino=[]; post=[]\ndef dfs(i):\n if i==-1: return\n v,l,r=nodes[i]; pre.append(v); dfs(l); ino.append(v); dfs(r); post.append(v)\ndfs(0)\nprint(*pre,sep=\" \"); print(*ino,sep=\" \"); print(*post,sep=\" \")",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3\n2 1 2\n1 -1 -1\n3 -1 -1\n",
    "2 1 3\n1 2 3\n1 3 2"
   ],
   [
    "1\n7 -1 -1\n",
    "7\n7\n7"
   ],
   [
    "2\n5 -1 1\n6 -1 -1\n",
    "5 6\n5 6\n6 5"
   ]
  ]
 },
 {
  "id": "D16-2",
  "level": 16,
  "title": "Maximum depth of binary tree",
  "type": "Binary trees",
  "difficulty": "Easy",
  "companies": [],
  "text": "Maximum depth of binary tree.\nFirst line n (1 to 100). Next n lines give value left right for nodes 0 to n-1 in order. Children are node indices or -1. Input is a valid binary tree rooted at node 0.\nOutput: Maximum number of nodes on a root-to-leaf path.",
  "format": "First line n (1 to 100). Next n lines give value left right for nodes 0 to n-1 in order. Children are node indices or -1. Input is a valid binary tree rooted at node 0.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Depth is one plus the maximum child depth.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Depth is one plus the maximum child depth.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input()); nodes=[tuple(map(int,input().split())) for _ in range(n)]\ndef depth(i):\n if i==-1: return 0\n _,l,r=nodes[i]; return 1+max(depth(l),depth(r))\nprint(depth(0))",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3\n2 1 2\n1 -1 -1\n3 -1 -1\n",
    "2"
   ],
   [
    "1\n7 -1 -1\n",
    "1"
   ],
   [
    "2\n5 -1 1\n6 -1 -1\n",
    "2"
   ]
  ]
 },
 {
  "id": "D16-3",
  "level": 16,
  "title": "Binary tree diameter",
  "type": "Binary trees",
  "difficulty": "Medium",
  "companies": [],
  "text": "Binary tree diameter.\nFirst line n (1 to 100). Next n lines give value left right for nodes 0 to n-1 in order. Children are node indices or -1. Input is a valid binary tree rooted at node 0.\nOutput: Maximum number of edges on a path between any two nodes.",
  "format": "First line n (1 to 100). Next n lines give value left right for nodes 0 to n-1 in order. Children are node indices or -1. Input is a valid binary tree rooted at node 0.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "At each node, combine the heights of its left and right subtrees.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "At each node, combine the heights of its left and right subtrees.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input()); nodes=[tuple(map(int,input().split())) for _ in range(n)]; best=0\ndef height(i):\n global best\n if i==-1: return 0\n _,l,r=nodes[i]; a=height(l); b=height(r); best=max(best,a+b); return 1+max(a,b)\nheight(0); print(best)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3\n2 1 2\n1 -1 -1\n3 -1 -1\n",
    "2"
   ],
   [
    "1\n7 -1 -1\n",
    "0"
   ],
   [
    "3\n1 1 -1\n2 2 -1\n3 -1 -1\n",
    "2"
   ]
  ]
 },
 {
  "id": "D17-1",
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
  "id": "D17-2",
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
  "id": "D17-3",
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
  "id": "D18-1",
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
  "id": "D18-2",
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
  "id": "D18-3",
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
  "id": "D19-1",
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
  "id": "D19-2",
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
  "id": "D19-3",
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
  "id": "D20-1",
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
  "id": "D20-2",
  "level": 20,
  "title": "Permutations",
  "type": "Backtracking",
  "difficulty": "Medium",
  "companies": [],
  "text": "Permutations.\nOne line of distinct integers, length 1 to 7.\nOutput: All permutations, one per line, in lexicographic order.",
  "format": "One line of distinct integers, length 1 to 7.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Choose each unused element, recurse, then undo the choice.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Choose each unused element, recurse, then undo the choice.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "from itertools import permutations\na=sorted(map(int,input().split()))\ndef dfs(path,used):\n if len(path)==len(a): print(*path); return\n for i,x in enumerate(a):\n  if i not in used: dfs(path+[x],used|{i})\ndfs([],set())",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "1 2 3\n",
    "1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1"
   ],
   [
    "4\n",
    "4"
   ],
   [
    "-1 2\n",
    "-1 2\n2 -1"
   ]
  ]
 },
 {
  "id": "D20-3",
  "level": 20,
  "title": "Combination sum",
  "type": "Backtracking",
  "difficulty": "Medium",
  "companies": [],
  "text": "Combination sum.\nFirst line: distinct positive candidate integers. Second line: target (0 to 25). Each candidate may be reused.\nOutput: Number of unordered combinations that sum to target.",
  "format": "First line: distinct positive candidate integers. Second line: target (0 to 25). Each candidate may be reused.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Choose candidates in nondecreasing order to avoid counting permutations.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Choose candidates in nondecreasing order to avoid counting permutations.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=sorted(map(int,input().split())); t=int(input()); dp=[0]*(t+1); dp[0]=1\nfor x in a:\n for v in range(x,t+1): dp[v]+=dp[v-x]\nprint(dp[t])",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "2 3 6 7\n7\n",
    "2"
   ],
   [
    "2\n3\n",
    "0"
   ],
   [
    "1 2\n4\n",
    "3"
   ]
  ]
 },
 {
  "id": "D21-1",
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
  "id": "D21-2",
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
  "id": "D21-3",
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
  "id": "D22-1",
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
  "id": "D22-2",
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
  "id": "D22-3",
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
  "id": "D23-1",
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
  "id": "D23-2",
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
  "id": "D23-3",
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
  "id": "D24-1",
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
  "id": "D24-2",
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
  "id": "D24-3",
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
  "id": "D25-1",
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
   "Use Kahn’s indegree algorithm."
  ],
  "solution": "Use Kahn’s indegree algorithm.",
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
  "id": "D25-2",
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
  "id": "D25-3",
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
  "id": "D26-1",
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
  "id": "D26-2",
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
  "id": "D26-3",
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
  "id": "D27-1",
  "level": 27,
  "title": "Longest common subsequence",
  "type": "2D dynamic programming",
  "difficulty": "Medium",
  "companies": [],
  "text": "Longest common subsequence.\nTwo lines of lowercase strings, possibly empty, each at most 200 characters.\nOutput: Length of the longest common subsequence",
  "format": "Two lines of lowercase strings, possibly empty, each at most 200 characters.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Use dp[i][j] for the first i and j characters.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Use dp[i][j] for the first i and j characters.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=input(); b=input()\nd=[[0]*(len(b)+1) for _ in range(len(a)+1)]\nfor i in range(1,len(a)+1):\n    for j in range(1,len(b)+1):\n        d[i][j]=d[i-1][j-1]+1 if a[i-1]==b[j-1] else max(d[i-1][j],d[i][j-1])\nprint(d[-1][-1])",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "abcde\nace\n",
    "3"
   ],
   [
    "abc\ndef\n",
    "0"
   ],
   [
    "\na\n",
    "0"
   ]
  ]
 },
 {
  "id": "D27-2",
  "level": 27,
  "title": "Unique grid paths",
  "type": "2D dynamic programming",
  "difficulty": "Medium",
  "companies": [],
  "text": "Unique grid paths.\nOne line m n (1 to 100). Move only right or down from top-left to bottom-right.\nOutput: Number of paths",
  "format": "One line m n (1 to 100). Move only right or down from top-left to bottom-right.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Each cell receives paths from above and from the left.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Each cell receives paths from above and from the left.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "m,n=map(int,input().split())\nd=[1]*n\nfor i in range(1,m):\n for j in range(1,n): d[j]+=d[j-1]\nprint(d[-1])",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 3\n",
    "6"
   ],
   [
    "1 5\n",
    "1"
   ],
   [
    "2 4\n",
    "4"
   ]
  ]
 },
 {
  "id": "D27-3",
  "level": 27,
  "title": "Edit distance",
  "type": "2D dynamic programming",
  "difficulty": "Medium",
  "companies": [],
  "text": "Edit distance.\nTwo lines of lowercase strings, possibly empty, each at most 200 characters.\nOutput: Minimum insertions, deletions or substitutions to transform the first into the second",
  "format": "Two lines of lowercase strings, possibly empty, each at most 200 characters.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Compare the last characters and consider the three possible edits.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Compare the last characters and consider the three possible edits.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=input(); b=input()\nd=list(range(len(b)+1))\nfor i,x in enumerate(a,1):\n p=d; d=[i]+[0]*len(b)\n for j,y in enumerate(b,1):\n  d[j]=min(p[j]+1,d[j-1]+1,p[j-1]+(x!=y))\nprint(d[-1])",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "horse\nros\n",
    "3"
   ],
   [
    "\nabc\n",
    "3"
   ],
   [
    "abc\nabc\n",
    "0"
   ]
  ]
 },
 {
  "id": "D28-1",
  "level": 28,
  "title": "Implement a trie",
  "type": "Tries and prefix strings",
  "difficulty": "Medium",
  "companies": [],
  "text": "Implement a trie.\nFirst line n, then n lines: insert word, search word, or prefix word. Words are lowercase and nonempty.\nOutput: For search and prefix commands print YES or NO, one per line.",
  "format": "First line n, then n lines: insert word, search word, or prefix word. Words are lowercase and nonempty.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Store children in dictionaries and mark word endings separately.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Store children in dictionaries and mark word endings separately.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "root={}; end=\"#\"\nfor _ in range(int(input())):\n op,w=input().split(); node=root\n for c in w:\n  if op==\"insert\": node=node.setdefault(c,{})\n  else: node=node.get(c) if node is not None else None\n if op==\"search\": print(\"YES\" if node is not None and end in node else \"NO\")\n elif op==\"prefix\": print(\"YES\" if node is not None else \"NO\")\n else: node[end]=True",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "5\ninsert apple\nsearch app\nprefix app\ninsert app\nsearch app\n",
    "NO\nYES\nYES"
   ],
   [
    "2\nsearch a\nprefix a\n",
    "NO\nNO"
   ],
   [
    "3\ninsert a\ninsert a\nsearch a\n",
    "YES"
   ]
  ]
 },
 {
  "id": "D28-2",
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
  "id": "D28-3",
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
  "id": "D29-1",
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
  "id": "D29-2",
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
  "id": "D29-3",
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
  "id": "D30-1",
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
  "id": "D30-2",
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
  "id": "D30-3",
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
  "id": "D31-1",
  "level": 31,
  "title": "Merge intervals",
  "type": "Intervals",
  "difficulty": "Medium",
  "companies": [],
  "text": "Merge intervals.\nFirst line n (1 to 100), then n lines l r with l <= r. Intervals are closed.\nOutput: Merged intervals in ascending order, one per line",
  "format": "First line n (1 to 100), then n lines l r with l <= r. Intervals are closed.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Sort by start, then extend the last merged interval if they overlap.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Sort by start, then extend the last merged interval if they overlap.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input()); a=sorted(tuple(map(int,input().split())) for _ in range(n)); out=[]\nfor l,r in a:\n if out and l<=out[-1][1]: out[-1][1]=max(out[-1][1],r)\n else: out.append([l,r])\nfor l,r in out: print(l,r)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3\n1 3\n2 5\n8 9\n",
    "1 5\n8 9"
   ],
   [
    "2\n1 2\n2 4\n",
    "1 4"
   ],
   [
    "1\n-2 -1\n",
    "-2 -1"
   ]
  ]
 },
 {
  "id": "D31-2",
  "level": 31,
  "title": "Meeting rooms",
  "type": "Intervals",
  "difficulty": "Medium",
  "companies": [],
  "text": "Meeting rooms.\nFirst line n (1 to 100), then n lines l r with l <= r. Intervals are closed.\nOutput: Minimum rooms needed; a meeting ending at time t frees its room for another starting at t. All intervals have l < r.",
  "format": "First line n (1 to 100), then n lines l r with l <= r. Intervals are closed.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Keep the earliest room end in a min-heap.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Keep the earliest room end in a min-heap.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "import heapq\nn=int(input()); a=sorted(tuple(map(int,input().split())) for _ in range(n)); h=[]\nfor l,r in a:\n if h and h[0]<=l: heapq.heappop(h)\n heapq.heappush(h,r)\nprint(len(h))",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3\n0 30\n5 10\n15 20\n",
    "2"
   ],
   [
    "2\n1 2\n2 3\n",
    "1"
   ],
   [
    "3\n1 4\n2 5\n3 6\n",
    "3"
   ]
  ]
 },
 {
  "id": "D31-3",
  "level": 31,
  "title": "Non-overlapping intervals",
  "type": "Intervals",
  "difficulty": "Medium",
  "companies": [],
  "text": "Non-overlapping intervals.\nFirst line n (1 to 100), then n lines l r with l <= r. Intervals are closed.\nOutput: Minimum intervals to remove so remaining intervals do not overlap; touching endpoints are allowed.",
  "format": "First line n (1 to 100), then n lines l r with l <= r. Intervals are closed.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Keep intervals with the earliest finishing time.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Keep intervals with the earliest finishing time.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input()); a=sorted((tuple(map(int,input().split())) for _ in range(n)),key=lambda p:p[1]); end=float(\"-inf\"); keep=0\nfor l,r in a:\n if l>=end: keep+=1; end=r\nprint(n-keep)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3\n1 2\n2 3\n1 3\n",
    "1"
   ],
   [
    "2\n1 2\n2 3\n",
    "0"
   ],
   [
    "3\n1 5\n2 3\n3 4\n",
    "1"
   ]
  ]
 },
 {
  "id": "D32-1",
  "level": 32,
  "title": "Spiral matrix",
  "type": "Matrix traversal",
  "difficulty": "Medium",
  "companies": [],
  "text": "Spiral matrix.\nFirst line m n (1 to 100). Next m lines each contain n integers.\nOutput: All elements in clockwise spiral order starting at top-left, space-separated",
  "format": "First line m n (1 to 100). Next m lines each contain n integers.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Maintain four boundaries and shrink them after each side.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Maintain four boundaries and shrink them after each side.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "m,n=map(int,input().split()); a=[list(map(int,input().split())) for _ in range(m)]\nt,b,l,r=0,m-1,0,n-1; out=[]\nwhile t<=b and l<=r:\n out+=a[t][l:r+1]; t+=1\n for i in range(t,b+1): out.append(a[i][r])\n r-=1\n if t<=b:\n  out+=a[b][l:r+1][::-1]; b-=1\n if l<=r:\n  for i in range(b,t-1,-1): out.append(a[i][l])\n  l+=1\nprint(*out)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "2 3\n1 2 3\n4 5 6\n",
    "1 2 3 6 5 4"
   ],
   [
    "1 1\n7\n",
    "7"
   ],
   [
    "3 1\n1\n2\n3\n",
    "1 2 3"
   ]
  ]
 },
 {
  "id": "D32-2",
  "level": 32,
  "title": "Set matrix zeroes",
  "type": "Matrix traversal",
  "difficulty": "Medium",
  "companies": [],
  "text": "Set matrix zeroes.\nFirst line m n (1 to 100). Next m lines each contain n integers.\nOutput: Print the matrix after setting every row and column containing an original zero to zero",
  "format": "First line m n (1 to 100). Next m lines each contain n integers.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Record affected rows and columns before changing anything.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Record affected rows and columns before changing anything.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "m,n=map(int,input().split()); a=[list(map(int,input().split())) for _ in range(m)]\nrows=set(); cols=set()\nfor i in range(m):\n for j in range(n):\n  if a[i][j]==0: rows.add(i); cols.add(j)\nfor i in range(m): print(*(0 if i in rows or j in cols else a[i][j] for j in range(n)))",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "2 3\n1 0 3\n4 5 6\n",
    "0 0 0\n4 0 6"
   ],
   [
    "1 2\n1 2\n",
    "1 2"
   ],
   [
    "2 2\n0 1\n1 1\n",
    "0 0\n0 1"
   ]
  ]
 },
 {
  "id": "D32-3",
  "level": 32,
  "title": "Number of islands",
  "type": "Matrix traversal",
  "difficulty": "Medium",
  "companies": [],
  "text": "Number of islands.\nFirst line m n (1 to 100). Next m lines contain n characters 0 or 1 without spaces. Land is 1; only four-directional neighbors connect.\nOutput: Number of connected land components",
  "format": "First line m n (1 to 100). Next m lines contain n characters 0 or 1 without spaces. Land is 1; only four-directional neighbors connect.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Each unvisited land cell starts a flood fill.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Each unvisited land cell starts a flood fill.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "m,n=map(int,input().split()); a=[list(input().strip()) for _ in range(m)]; count=0\nfor i in range(m):\n for j in range(n):\n  if a[i][j]==\"1\":\n   count+=1; a[i][j]=\"0\"; st=[(i,j)]\n   while st:\n    x,y=st.pop()\n    for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):\n     u,v=x+dx,y+dy\n     if 0<=u<m and 0<=v<n and a[u][v]==\"1\": a[u][v]=\"0\"; st.append((u,v))\nprint(count)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 4\n1100\n0100\n0011\n",
    "2"
   ],
   [
    "1 1\n0\n",
    "0"
   ],
   [
    "2 2\n10\n01\n",
    "2"
   ]
  ]
 },
 {
  "id": "D33-1",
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
  "id": "D33-2",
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
  "id": "D33-3",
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
  "id": "D34-1",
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
  "id": "D34-2",
  "level": 34,
  "title": "Minimum spanning tree",
  "type": "Advanced graph algorithms",
  "difficulty": "Medium",
  "companies": [],
  "text": "Minimum spanning tree.\nFirst line n m (1 <= n <= 100). Next m lines u v w, undirected weighted edges, vertices 0 to n-1.\nOutput: Minimum total weight to connect all vertices, or -1 if disconnected.",
  "format": "First line n m (1 <= n <= 100). Next m lines u v w, undirected weighted edges, vertices 0 to n-1.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Sort edges by weight and use DSU to avoid cycles.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Sort edges by weight and use DSU to avoid cycles.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n,m=map(int,input().split()); edges=[]\nfor _ in range(m):\n u,v,w=map(int,input().split()); edges.append((w,u,v))\np=list(range(n))\ndef find(x):\n while p[x]!=x: p[x]=p[p[x]]; x=p[x]\n return x\ntotal=0; count=0\nfor w,u,v in sorted(edges):\n a,b=find(u),find(v)\n if a!=b: p[a]=b; total+=w; count+=1\nprint(total if count==n-1 else -1)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "3 3\n0 1 2\n1 2 3\n0 2 9\n",
    "5"
   ],
   [
    "3 1\n0 1 1\n",
    "-1"
   ],
   [
    "1 0\n",
    "0"
   ]
  ]
 },
 {
  "id": "D34-3",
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
  "id": "D35-1",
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
  "id": "D35-2",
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
  "id": "D35-3",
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
  "id": "D36-1",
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
  "id": "D36-2",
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
  "id": "D36-3",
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
  "id": "D37-1",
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
  "id": "D37-2",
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
  "id": "D37-3",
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
  "id": "D38-1",
  "level": 38,
  "title": "Min stack",
  "type": "Design data structures",
  "difficulty": "Medium",
  "companies": [],
  "text": "Min stack.\nFirst line q (1 to 1000), then q commands: push x, pop, top, min. pop, top and min are only called on a nonempty stack.\nOutput: Print the result of each top or min command on its own line.",
  "format": "First line q (1 to 1000), then q commands: push x, pop, top, min. pop, top and min are only called on a nonempty stack.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Store the minimum alongside each pushed value.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Store the minimum alongside each pushed value.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=[]\nfor _ in range(int(input())):\n a=input().split()\n if a[0]==\"push\":\n  x=int(a[1]); s.append((x,min(x,s[-1][1]) if s else x))\n elif a[0]==\"pop\": s.pop()\n elif a[0]==\"top\": print(s[-1][0])\n else: print(s[-1][1])",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "7\npush 4\npush 2\nmin\npop\nmin\ntop\npop\n",
    "2\n4\n4"
   ],
   [
    "3\npush -1\nmin\ntop\n",
    "-1\n-1"
   ],
   [
    "4\npush 2\npush 2\npop\nmin\n",
    "2"
   ]
  ]
 },
 {
  "id": "D38-2",
  "level": 38,
  "title": "LRU cache",
  "type": "Design data structures",
  "difficulty": "Medium",
  "companies": [],
  "text": "LRU cache.\nFirst line capacity q (capacity >= 1). Next q lines: put key value or get key. Keys and values are integers. A successful get or put marks the key most recently used. Evict least recently used when full.\nOutput: For each get, print the value or -1 if absent, one per line.",
  "format": "First line capacity q (capacity >= 1). Next q lines: put key value or get key. Keys and values are integers. A successful get or put marks the key most recently used. Evict least recently used when full.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Combine a hash map with recency ordering.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Combine a hash map with recency ordering.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "from collections import OrderedDict\ncap,q=map(int,input().split()); d=OrderedDict()\nfor _ in range(q):\n a=input().split(); k=int(a[1])\n if a[0]==\"get\":\n  print(d.get(k,-1))\n  if k in d: d.move_to_end(k)\n else:\n  d[k]=int(a[2]); d.move_to_end(k)\n  if len(d)>cap: d.popitem(last=False)",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "2 6\nput 1 10\nput 2 20\nget 1\nput 3 30\nget 2\nget 3\n",
    "10\n-1\n30"
   ],
   [
    "1 3\nput 1 5\nput 1 7\nget 1\n",
    "7"
   ],
   [
    "1 1\nget 8\n",
    "-1"
   ]
  ]
 },
 {
  "id": "D38-3",
  "level": 38,
  "title": "Time-based key value store",
  "type": "Design data structures",
  "difficulty": "Medium",
  "companies": [],
  "text": "Time-based key value store.\nFirst line q. Next q lines: set key value timestamp or get key timestamp. Keys and values have no spaces. Timestamps for each key are strictly increasing across set operations.\nOutput: For each get print the value at the latest timestamp <= query timestamp, or NONE if absent.",
  "format": "First line q. Next q lines: set key value timestamp or get key timestamp. Keys and values have no spaces. Timestamps for each key are strictly increasing across set operations.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Keep sorted timestamps per key and binary-search the last valid one.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Keep sorted timestamps per key and binary-search the last valid one.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "from bisect import bisect_right\nd={}\nfor _ in range(int(input())):\n a=input().split(); k=a[1]\n if a[0]==\"set\":\n  ts,vs=d.setdefault(k,([],[])); ts.append(int(a[3])); vs.append(a[2])\n else:\n  ts,vs=d.get(k,([],[])); i=bisect_right(ts,int(a[2]))-1\n  print(vs[i] if i>=0 else \"NONE\")",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "4\nset a x 2\nget a 1\nget a 2\nget b 9\n",
    "NONE\nx\nNONE"
   ],
   [
    "3\nset a x 1\nset a y 4\nget a 3\n",
    "x"
   ],
   [
    "2\nset b z 5\nget b 10\n",
    "z"
   ]
  ]
 },
 {
  "id": "D39-1",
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
  "id": "D39-2",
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
  "id": "D39-3",
  "level": 39,
  "title": "Sieve of Eratosthenes",
  "type": "Advanced number theory",
  "difficulty": "Easy",
  "companies": [],
  "text": "Sieve of Eratosthenes.\nOne integer n (2 <= n <= 1000000).\nOutput: All primes <= n, space-separated.",
  "format": "One integer n (2 <= n <= 1000000).",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Mark multiples starting at p squared.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Mark multiples starting at p squared.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "n=int(input()); p=[True]*(n+1); p[0]=p[1]=False\nfor i in range(2,int(n**0.5)+1):\n if p[i]:\n  for j in range(i*i,n+1,i): p[j]=False\nprint(*(i for i in range(2,n+1) if p[i]))",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "10\n",
    "2 3 5 7"
   ],
   [
    "2\n",
    "2"
   ],
   [
    "20\n",
    "2 3 5 7 11 13 17 19"
   ]
  ]
 },
 {
  "id": "D40-1",
  "level": 40,
  "title": "Word break",
  "type": "Mixed interview practice",
  "difficulty": "Medium",
  "companies": [],
  "text": "Word break.\nFirst line: lowercase string s. Second line: space-separated nonempty dictionary words. Words may be reused.\nOutput: YES if s can be segmented into dictionary words, otherwise NO.",
  "format": "First line: lowercase string s. Second line: space-separated nonempty dictionary words. Words may be reused.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Let dp[i] mean the prefix of length i can be segmented.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Let dp[i] mean the prefix of length i can be segmented.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "s=input(); words=input().split(); dp=[False]*(len(s)+1); dp[0]=True\nfor i in range(1,len(s)+1):\n dp[i]=any(i>=len(w) and dp[i-len(w)] and s[i-len(w):i]==w for w in words)\nprint(\"YES\" if dp[-1] else \"NO\")",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "leetcode\nleet code\n",
    "YES"
   ],
   [
    "catsandog\ncats dog sand and cat\n",
    "NO"
   ],
   [
    "aaaa\na aa\n",
    "YES"
   ]
  ]
 },
 {
  "id": "D40-2",
  "level": 40,
  "title": "Jump game",
  "type": "Mixed interview practice",
  "difficulty": "Medium",
  "companies": [],
  "text": "Jump game.\nOne line of nonnegative integers. Each value is the maximum jump length from that index.\nOutput: YES if the last index is reachable from index 0, otherwise NO.",
  "format": "One line of nonnegative integers. Each value is the maximum jump length from that index.",
  "explain": "Try the sample by hand before coding.",
  "hints": [
   "Maintain the farthest reachable index.",
   "Trace the sample and check the smallest valid input."
  ],
  "solution": "Maintain the farthest reachable index.",
  "pyStart": "# Read input and print the result.\n",
  "cppStart": "// Python only in this edition.\n",
  "py": "a=list(map(int,input().split())); reach=0\nfor i,x in enumerate(a):\n if i>reach: break\n reach=max(reach,i+x)\nprint(\"YES\" if reach>=len(a)-1 else \"NO\")",
  "cpp": "// Python-only question bank. See the Python reference solution.",
  "tests": [
   [
    "2 3 1 1 4\n",
    "YES"
   ],
   [
    "3 2 1 0 4\n",
    "NO"
   ],
   [
    "0\n",
    "YES"
   ]
  ]
 },
 {
  "id": "D40-3",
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
  "concept": "A binary tree node has up to two children. Traversals visit nodes in different orders. Recursion can return information from each subtree.",
  "walk": "For root 2 with left 1 and right 3, inorder visits 1, 2, 3.",
  "code": "v=[2,1,3]; left=[1,-1,-1]; right=[2,-1,-1]\ndef inorder(i):\n if i==-1: return\n inorder(left[i]); print(v[i],end=\" \"); inorder(right[i])\ninorder(0)",
  "complexity": "O(n) time and O(h) recursion stack for tree height h."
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
  "concept": "A table can store answers for two prefixes or grid coordinates. Define the state and base cases before writing the recurrence.",
  "walk": "For LCS of ab and ac, matching a gives length 1; the remaining letters differ.",
  "code": "a=input(); b=input()\nd=[[0]*(len(b)+1) for _ in range(len(a)+1)]\nfor i in range(1,len(a)+1):\n    for j in range(1,len(b)+1):\n        d[i][j]=d[i-1][j-1]+1 if a[i-1]==b[j-1] else max(d[i-1][j],d[i][j-1])\nprint(d[-1][-1])",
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
  "concept": "Intervals are ranges with a start and end. Sorting by start makes merging overlaps easier; sorting by end helps choose non-overlapping intervals.",
  "walk": "[1,3] and [2,5] merge to [1,5].",
  "code": "a=sorted([(1,3),(2,5),(8,9)])\nout=[]\nfor l,r in a:\n    if out and l<=out[-1][1]: out[-1][1]=max(out[-1][1],r)\n    else: out.append([l,r])\nprint(out)",
  "complexity": "O(n log n) time for sorting; O(n) output space."
 },
 {
  "concept": "A matrix is a grid of rows and columns. Check bounds before visiting neighbors; mark visited cells when needed.",
  "walk": "In a 2 by 2 grid, the top-left cell has right and down neighbors.",
  "code": "m,n=map(int,input().split())\na=[list(map(int,input().split())) for _ in range(m)]\nfor row in a: print(*row[::-1])",
  "complexity": "O(mn) time and O(mn) input storage."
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
  "concept": "Design questions combine operations with a data structure. Decide what each operation must do and what state to keep.",
  "walk": "A stack can keep the minimum at each depth; popping restores the previous minimum.",
  "code": "s=[]\nfor x in [4,2,5]: s.append((x,min(x,s[-1][1]) if s else x))\nprint(s[-1][1])",
  "complexity": "O(1) per stack operation; O(n) space."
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

// Optional interview practice: 12 additional problems.
QUESTIONS.push(...[{"id": "B41-1", "level": 41, "title": "Count connected components", "type": "Graph interview bonus", "difficulty": "Medium", "companies": [], "text": "Count connected components among n vertices, including isolated vertices.", "format": "First line n m; next m lines: undirected edges u v (0-indexed).", "explain": "The first test below is an example.", "hints": ["Start a DFS from each unvisited vertex.", "Trace the example by hand before coding."], "solution": "Connected components are groups of vertices reachable from one another. Mark each visited vertex once.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n    u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nseen=set(); count=0\nfor i in range(n):\n    if i in seen: continue\n    count+=1; stack=[i]; seen.add(i)\n    while stack:\n        for v in g[stack.pop()]:\n            if v not in seen: seen.add(v); stack.append(v)\nprint(count)\n", "cpp": "", "tests": [["5 3\n0 1\n1 2\n3 4\n", "2"], ["4 0\n", "4"], ["3 3\n0 1\n1 2\n2 0\n", "1"]]}, {"id": "B41-2", "level": 41, "title": "Shortest unweighted path", "type": "Graph interview bonus", "difficulty": "Medium", "companies": [], "text": "Print the minimum number of edges from source to target, or -1 if unreachable.", "format": "First line n m; next m lines undirected edges u v; last line source target. Vertices 0 to n-1.", "explain": "The first test below is an example.", "hints": ["BFS explores vertices in increasing distance.", "Trace the example by hand before coding."], "solution": "In an unweighted graph, BFS visits vertices in order of distance from the start.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "from collections import deque\nn,m=map(int,input().split()); g=[[] for _ in range(n)]\nfor _ in range(m):\n    u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\ns,t=map(int,input().split()); d=[-1]*n; d[s]=0; q=deque([s])\nwhile q:\n    u=q.popleft()\n    for v in g[u]:\n        if d[v]==-1: d[v]=d[u]+1; q.append(v)\nprint(d[t])\n", "cpp": "", "tests": [["4 3\n0 1\n1 2\n0 2\n0 2\n", "1"], ["3 1\n0 1\n0 2\n", "-1"], ["1 0\n0 0\n", "0"]]}, {"id": "B41-3", "level": 41, "title": "Course schedule feasibility", "type": "Graph interview bonus", "difficulty": "Medium", "companies": [], "text": "Print YES if all courses can be completed, otherwise NO.", "format": "First line n m; next m lines u v meaning course u must precede v; 0-indexed.", "explain": "The first test below is an example.", "hints": ["A directed cycle prevents completion. Use indegrees and a queue.", "Trace the example by hand before coding."], "solution": "A directed acyclic graph can be processed by repeatedly removing vertices with zero indegree.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "from collections import deque\nn,m=map(int,input().split()); g=[[] for _ in range(n)]; deg=[0]*n\nfor _ in range(m):\n    u,v=map(int,input().split()); g[u].append(v); deg[v]+=1\nq=deque(i for i in range(n) if deg[i]==0); count=0\nwhile q:\n    u=q.popleft(); count+=1\n    for v in g[u]:\n        deg[v]-=1\n        if deg[v]==0: q.append(v)\nprint('YES' if count==n else 'NO')\n", "cpp": "", "tests": [["3 2\n0 1\n1 2\n", "YES"], ["2 2\n0 1\n1 0\n", "NO"], ["1 0\n", "YES"]]}, {"id": "B42-1", "level": 42, "title": "Minimum coins", "type": "Dynamic programming bonus", "difficulty": "Medium", "companies": [], "text": "Print the minimum number of coins to make target, or -1 if impossible.", "format": "First line target >= 0; second line distinct positive coin denominations. Unlimited coins.", "explain": "The first test below is an example.", "hints": ["Let dp[x] be the fewest coins to make x.", "Trace the example by hand before coding."], "solution": "For each amount, try taking one coin and use the best answer for the remaining amount.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "t=int(input()); coins=list(map(int,input().split())); dp=[0]+[t+1]*t\nfor x in range(1,t+1):\n    for c in coins:\n        if c<=x: dp[x]=min(dp[x],dp[x-c]+1)\nprint(-1 if dp[t]>t else dp[t])\n", "cpp": "", "tests": [["6\n1 3 4\n", "2"], ["3\n2\n", "-1"], ["0\n2 5\n", "0"]]}, {"id": "B42-2", "level": 42, "title": "Longest increasing subsequence", "type": "Dynamic programming bonus", "difficulty": "Medium", "companies": [], "text": "Print the length of the longest strictly increasing subsequence.", "format": "One line of space-separated integers, at least one.", "explain": "The first test below is an example.", "hints": ["Maintain the smallest possible tail for each subsequence length.", "Trace the example by hand before coding."], "solution": "Maintain minimal tails of increasing subsequences; binary search finds where each value belongs.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "from bisect import bisect_left\na=list(map(int,input().split())); tails=[]\nfor x in a:\n    i=bisect_left(tails,x)\n    if i==len(tails): tails.append(x)\n    else: tails[i]=x\nprint(len(tails))\n", "cpp": "", "tests": [["10 9 2 5 3 7 101 18\n", "4"], ["2 2 2\n", "1"], ["-3 -2 -1\n", "3"]]}, {"id": "B42-3", "level": 42, "title": "Longest common subsequence", "type": "Dynamic programming bonus", "difficulty": "Medium", "companies": [], "text": "Print the length of the longest common subsequence.", "format": "Two lines of text, each a string (possibly empty).", "explain": "The first test below is an example.", "hints": ["Compare prefixes; matching final characters extend a smaller answer.", "Trace the example by hand before coding."], "solution": "LCS compares prefixes of two strings. Equal last characters extend a common subsequence.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "a=input(); b=input(); dp=[0]*(len(b)+1)\nfor x in a:\n    prev=0\n    for j,y in enumerate(b,1):\n        old=dp[j]\n        dp[j]=prev+1 if x==y else max(dp[j],dp[j-1])\n        prev=old\nprint(dp[-1])\n", "cpp": "", "tests": [["abcde\nace\n", "4"], ["abc\ndef\n", "1"], ["\nabc\n", "1"]]}, {"id": "B43-1", "level": 43, "title": "Jump game", "type": "Greedy interview bonus", "difficulty": "Medium", "companies": [], "text": "Each value is the maximum forward jump length. Print YES if the last index is reachable, else NO.", "format": "One line of nonnegative integers, at least one.", "explain": "The first test below is an example.", "hints": ["Track the farthest reachable index.", "Trace the example by hand before coding."], "solution": "If an index is reachable, use its jump length to extend the farthest reachable position.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "a=list(map(int,input().split())); reach=0\nfor i,x in enumerate(a):\n    if i>reach: break\n    reach=max(reach,i+x)\nprint('YES' if reach>=len(a)-1 else 'NO')\n", "cpp": "", "tests": [["2 3 1 1 4\n", "YES"], ["3 2 1 0 4\n", "NO"], ["0\n", "YES"]]}, {"id": "B43-2", "level": 43, "title": "Minimum interval removals", "type": "Greedy interview bonus", "difficulty": "Medium", "companies": [], "text": "Print the minimum number of intervals to remove so the rest do not overlap.", "format": "First line n >= 1; next n lines start end, with start < end. Intervals touching at endpoints do not overlap.", "explain": "The first test below is an example.", "hints": ["Keep intervals with earliest finishing times.", "Trace the example by hand before coding."], "solution": "To maximize the number of non-overlapping intervals, choose the earliest finishing compatible interval.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "n=int(input()); a=[tuple(map(int,input().split())) for _ in range(n)]\na.sort(key=lambda x:x[1]); end=float('-inf'); kept=0\nfor s,e in a:\n    if s>=end: kept+=1; end=e\nprint(n-kept)\n", "cpp": "", "tests": [["3\n1 2\n2 3\n3 4\n", "0"], ["3\n1 2\n1 3\n2 4\n", "1"], ["2\n1 5\n2 3\n", "1"]]}, {"id": "B43-3", "level": 43, "title": "Minimum platforms", "type": "Greedy interview bonus", "difficulty": "Medium", "companies": [], "text": "Print the minimum platforms needed. An arrival at the same time as a departure needs a separate platform.", "format": "First line n >= 1; next line n arrival times; next line n departure times. Times are integers; each departure is after its arrival.", "explain": "The first test below is an example.", "hints": ["Sort arrivals and departures; count simultaneous trains.", "Trace the example by hand before coding."], "solution": "Sort arrival and departure times separately, sweeping through them to track occupancy.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "n=int(input()); a=sorted(map(int,input().split())); d=sorted(map(int,input().split()))\ni=j=active=best=0\nwhile i<n:\n    if j==n or a[i]<=d[j]:\n        active+=1; best=max(best,active); i+=1\n    else: active-=1; j+=1\nprint(best)\n", "cpp": "", "tests": [["3\n1 2 4\n3 5 6\n", "2"], ["2\n1 3\n3 5\n", "2"], ["2\n1 5\n2 6\n", "1"]]}, {"id": "B44-1", "level": 44, "title": "Binary tree maximum depth", "type": "Tree interview bonus", "difficulty": "Medium", "companies": [], "text": "Print the maximum number of nodes on a root-to-leaf path. Children are assigned left then right to non-null parents in level order.", "format": "One line of level-order values separated by spaces; null denotes missing child. Empty tree is null.", "explain": "The first test below is an example.", "hints": ["Use a queue and process one level at a time.", "Trace the example by hand before coding."], "solution": "Breadth-first traversal processes one depth at a time.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "from collections import deque\na=input().split()\nif not a or a[0]=='null': print(0)\nelse:\n    q=deque([a[0]]); i=1; depth=0\n    while q:\n        for _ in range(len(q)):\n            q.popleft()\n            for _ in range(2):\n                if i<len(a):\n                    if a[i]!='null': q.append(a[i])\n                    i+=1\n        depth+=1\n    print(depth)\n", "cpp": "", "tests": [["1 2 3 null 4\n", "3"], ["null\n", "0"], ["1 null 2 null 3\n", "3"]]}, {"id": "B44-2", "level": 44, "title": "Validate binary search tree", "type": "Tree interview bonus", "difficulty": "Medium", "companies": [], "text": "Print YES if the tree is a strict BST (no duplicates), otherwise NO. Empty tree is valid.", "format": "One line level-order integer values, null for missing child. Children are assigned left then right to non-null parents. Input is a valid tree encoding.", "explain": "The first test below is an example.", "hints": ["Carry lower and upper bounds down the tree.", "Trace the example by hand before coding."], "solution": "A BST requires every value to lie within bounds inherited from all ancestors.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "a=input().split()\nif not a or a[0]=='null': print('YES')\nelse:\n    stack=[(0,float('-inf'),float('inf'))]; i=1; ok=True\n    from collections import deque\n    q=deque(stack)\n    while q and ok:\n        idx,lo,hi=q.popleft(); x=int(a[idx])\n        if not lo<x<hi: ok=False; break\n        for low,high in [(lo,x),(x,hi)]:\n            if i<len(a):\n                if a[i]!='null': q.append((i,low,high))\n                i+=1\n    print('YES' if ok else 'NO')\n", "cpp": "", "tests": [["2 1 3\n", "YES"], ["5 1 4 null null 3 6\n", "NO"], ["2 2 3\n", "NO"]]}, {"id": "B44-3", "level": 44, "title": "Binary tree diameter", "type": "Tree interview bonus", "difficulty": "Medium", "companies": [], "text": "Print the diameter: maximum number of edges on a path between any two vertices.", "format": "First line n >= 1; next n-1 lines undirected edges u v of a tree, vertices 0 to n-1.", "explain": "The first test below is an example.", "hints": ["Find a farthest vertex from any start, then BFS again from it.", "Trace the example by hand before coding."], "solution": "For an unweighted tree, two BFS traversals find the longest path in edges.", "pyStart": "# Read input and print the answer.\n", "cppStart": "", "py": "from collections import deque\nn=int(input()); g=[[] for _ in range(n)]\nfor _ in range(n-1):\n    u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\ndef far(s):\n    d=[-1]*n; d[s]=0; q=deque([s])\n    while q:\n        u=q.popleft()\n        for v in g[u]:\n            if d[v]<0: d[v]=d[u]+1; q.append(v)\n    v=max(range(n),key=lambda i:d[i]); return v,d[v]\nv,_=far(0); print(far(v)[1])\n", "cpp": "", "tests": [["4\n0 1\n1 2\n2 3\n", "3"], ["1\n", "0"], ["4\n0 1\n0 2\n0 3\n", "2"]]}]);
COURSE.push(...[{"concept": "Connected components are groups of vertices reachable from one another. Mark each visited vertex once. In an unweighted graph, BFS visits vertices in order of distance from the start. A directed acyclic graph can be processed by repeatedly removing vertices with zero indegree.", "walk": "With edges 0–1 and 2–3, vertices 0 and 2 start separate searches. For 0–1–2, distances from 0 are 0, 1, 2. For 0→1→2, remove 0, then 1, then 2. A cycle leaves some vertices unprocessed.", "code": "n,m=map(int,input().split())\ng=[[] for _ in range(n)]\nfor _ in range(m):\n    u,v=map(int,input().split()); g[u].append(v); g[v].append(u)\nseen=set(); count=0\nfor i in range(n):\n    if i in seen: continue\n    count+=1; stack=[i]; seen.add(i)\n    while stack:\n        for v in g[stack.pop()]:\n            if v not in seen: seen.add(v); stack.append(v)\nprint(count)", "complexity": "Complexities for the three problems: O(n+m) time and space. O(n+m) time and space. O(n+m) time and space."}, {"concept": "For each amount, try taking one coin and use the best answer for the remaining amount. Maintain minimal tails of increasing subsequences; binary search finds where each value belongs. LCS compares prefixes of two strings. Equal last characters extend a common subsequence.", "walk": "For coins 1, 3, 4 and target 6, two 3s beat 4+1+1. For 3, 1, 2, 4, tails evolve [3], [1], [1,2], [1,2,4]. For abcde and ace, the common subsequence ace has length 3.", "code": "t=int(input()); coins=list(map(int,input().split())); dp=[0]+[t+1]*t\nfor x in range(1,t+1):\n    for c in coins:\n        if c<=x: dp[x]=min(dp[x],dp[x-c]+1)\nprint(-1 if dp[t]>t else dp[t])", "complexity": "Complexities for the three problems: O(target × number of coins) time, O(target) space. O(n log n) time, O(n) space. O(len(a) × len(b)) time, O(len(b)) space."}, {"concept": "If an index is reachable, use its jump length to extend the farthest reachable position. To maximize the number of non-overlapping intervals, choose the earliest finishing compatible interval. Sort arrival and departure times separately, sweeping through them to track occupancy.", "walk": "For 2, 0, 1, index 0 reaches index 2. For [1,2], [2,3], both can be kept under the stated endpoint rule. Arrivals at 1 and 2 before a departure at 3 require two platforms.", "code": "a=list(map(int,input().split())); reach=0\nfor i,x in enumerate(a):\n    if i>reach: break\n    reach=max(reach,i+x)\nprint('YES' if reach>=len(a)-1 else 'NO')", "complexity": "Complexities for the three problems: O(n) time, O(1) extra space. O(n log n) time, O(n) space. O(n log n) time, O(n) space."}, {"concept": "Breadth-first traversal processes one depth at a time. A BST requires every value to lie within bounds inherited from all ancestors. For an unweighted tree, two BFS traversals find the longest path in edges.", "walk": "A root with two children has depth 2. In 5, 1, 4, the left child 1 and right child 4 violate the root bound. A chain of four vertices has diameter three edges.", "code": "from collections import deque\na=input().split()\nif not a or a[0]=='null': print(0)\nelse:\n    q=deque([a[0]]); i=1; depth=0\n    while q:\n        for _ in range(len(q)):\n            q.popleft()\n            for _ in range(2):\n                if i<len(a):\n                    if a[i]!='null': q.append(a[i])\n                    i+=1\n        depth+=1\n    print(depth)", "complexity": "Complexities for the three problems: O(n) time and space. O(n) time and space. O(n) time and space."}]);
