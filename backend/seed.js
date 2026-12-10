require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Problem = require('./models/Problem');
const Job = require('./models/Job');
const User = require('./models/User');

const problems = [
  { title: 'Two Sum', difficulty: 'Easy', topic: 'Arrays & Strings', acceptance: 52.1, fnName: 'twoSum',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    example: 'Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]',
    starterCode: 'function twoSum(nums, target) {\n  // your code\n}\n',
    tests: [{ args: [[2,7,11,15], 9], expected: [0,1] }, { args: [[3,2,4], 6], expected: [1,2] }, { args: [[3,3], 6], expected: [0,1] }] },
  { title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', topic: 'Arrays & Strings', acceptance: 42.3, fnName: 'lengthOfLongestSubstring',
    description: 'Given a string s, find the length of the longest substring without repeating characters.',
    example: 'Input: s = "abcabcbb"\nOutput: 3',
    starterCode: 'function lengthOfLongestSubstring(s) {\n  // your code\n}\n',
    tests: [{ args: ['abcabcbb'], expected: 3 }, { args: ['bbbbb'], expected: 1 }, { args: ['pwwkew'], expected: 3 }, { args: [''], expected: 0 }] },
  { title: 'Reverse String', difficulty: 'Easy', topic: 'Arrays & Strings', acceptance: 76.4, fnName: 'reverseString',
    description: 'Return the reverse of the given string.', example: 'Input: "hello"\nOutput: "olleh"',
    starterCode: 'function reverseString(s) {\n  // your code\n}\n',
    tests: [{ args: ['hello'], expected: 'olleh' }, { args: ['a'], expected: 'a' }] },
  { title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked Lists', acceptance: 58.9, fnName: 'mergeSorted',
    description: 'Merge two sorted arrays (representing linked lists) into one sorted array.',
    example: 'Input: [1,2,4], [1,3,4]\nOutput: [1,1,2,3,4,4]',
    starterCode: 'function mergeSorted(a, b) {\n  // your code\n}\n',
    tests: [{ args: [[1,2,4],[1,3,4]], expected: [1,1,2,3,4,4] }, { args: [[],[]], expected: [] }, { args: [[],[0]], expected: [0] }] },
  { title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', topic: 'Trees & Graphs', acceptance: 73.2, fnName: 'maxDepth',
    description: 'Given a tree as nested array [val, left, right] (null for empty), return its maximum depth.',
    example: 'Input: [3,[9,null,null],[20,[15,null,null],[7,null,null]]]\nOutput: 3',
    starterCode: 'function maxDepth(node) {\n  // node = [val, left, right] or null\n}\n',
    tests: [{ args: [[3,[9,null,null],[20,[15,null,null],[7,null,null]]]], expected: 3 }, { args: [null], expected: 0 }] },
  { title: 'Climbing Stairs', difficulty: 'Easy', topic: 'Dynamic Programming', acceptance: 52.0, fnName: 'climbStairs',
    description: 'You can climb 1 or 2 steps at a time. How many distinct ways to reach step n?', example: 'Input: n = 3\nOutput: 3',
    starterCode: 'function climbStairs(n) {\n  // your code\n}\n',
    tests: [{ args: [2], expected: 2 }, { args: [3], expected: 3 }, { args: [10], expected: 89 }] },
];

const jobs = [
  { company: 'Microsoft', title: 'Software Engineer', location: 'Bengaluru, India', experience: '0-2 Yrs', skills: ['Java','Azure','DSA'], description: 'Develop scalable applications and work on cutting-edge technologies.' },
  { company: 'Google', title: 'SDE I', location: 'Hyderabad, India', experience: '0-2 Yrs', skills: ['C++','Python','DSA'], description: 'Build products used by billions of people.' },
  { company: 'Amazon', title: 'Software Development Engineer', location: 'Remote', experience: '0-3 Yrs', skills: ['Java','AWS','System Design'], description: 'Design and build distributed systems at scale.' },
  { company: 'Infosys', title: 'Full Stack Developer', location: 'Pune, India', experience: '1-3 Yrs', skills: ['React','Spring Boot','MongoDB'], description: 'Work on enterprise full-stack applications.' },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([Problem.deleteMany(), Job.deleteMany()]);
  await Problem.insertMany(problems);
  await Job.insertMany(jobs);
  if (!(await User.findOne({ email: 'demo@codesphere.ai' })))
    await User.create({ name: 'Demo User', email: 'demo@codesphere.ai', password: await bcrypt.hash('demo123', 10),
      title: 'Full Stack Developer', about: 'Passionate developer who loves React, Java and AI.', skills: ['React','Java','Spring Boot','MongoDB','DSA'] });
  console.log('Seeded. Login: demo@codesphere.ai / demo123');
  process.exit(0);
})();
