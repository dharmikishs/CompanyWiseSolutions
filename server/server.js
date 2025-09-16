const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const http = require('http');
const socketIo = require('socket.io');

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Import routes
const authRoutes = require('./routes/auth');
const problemsRoutes = require('./routes/problems');
const companiesRoutes = require('./routes/companies');
const submissionsRoutes = require('./routes/submissions');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/problems', problemsRoutes);
app.use('/api/companies', companiesRoutes);
app.use('/api/submissions', submissionsRoutes);

// Company-wise problems data (from the GitHub repo)
const companiesData = {
  'Amazon': {
    name: 'Amazon',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    problems: [
      { id: 1, title: 'Two Sum', difficulty: 'Easy', category: 'Array' },
      { id: 2, title: 'Add Two Numbers', difficulty: 'Medium', category: 'Linked List' },
      { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', category: 'String' },
      { id: 15, title: '3Sum', difficulty: 'Medium', category: 'Array' },
      { id: 20, title: 'Valid Parentheses', difficulty: 'Easy', category: 'Stack' },
      { id: 21, title: 'Merge Two Sorted Lists', difficulty: 'Easy', category: 'Linked List' },
      { id: 23, title: 'Merge k Sorted Lists', difficulty: 'Hard', category: 'Linked List' },
      { id: 42, title: 'Trapping Rain Water', difficulty: 'Hard', category: 'Array' },
      { id: 49, title: 'Group Anagrams', difficulty: 'Medium', category: 'String' },
      { id: 53, title: 'Maximum Subarray', difficulty: 'Medium', category: 'Array' }
    ]
  },
  'Google': {
    name: 'Google',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    problems: [
      { id: 1, title: 'Two Sum', difficulty: 'Easy', category: 'Array' },
      { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', category: 'String' },
      { id: 4, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', category: 'Array' },
      { id: 15, title: '3Sum', difficulty: 'Medium', category: 'Array' },
      { id: 17, title: 'Letter Combinations of a Phone Number', difficulty: 'Medium', category: 'String' },
      { id: 22, title: 'Generate Parentheses', difficulty: 'Medium', category: 'String' },
      { id: 31, title: 'Next Permutation', difficulty: 'Medium', category: 'Array' },
      { id: 33, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', category: 'Array' },
      { id: 34, title: 'Find First and Last Position of Element in Sorted Array', difficulty: 'Medium', category: 'Array' },
      { id: 39, title: 'Combination Sum', difficulty: 'Medium', category: 'Array' }
    ]
  },
  'Microsoft': {
    name: 'Microsoft',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
    problems: [
      { id: 1, title: 'Two Sum', difficulty: 'Easy', category: 'Array' },
      { id: 2, title: 'Add Two Numbers', difficulty: 'Medium', category: 'Linked List' },
      { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', category: 'String' },
      { id: 5, title: 'Longest Palindromic Substring', difficulty: 'Medium', category: 'String' },
      { id: 7, title: 'Reverse Integer', difficulty: 'Medium', category: 'Math' },
      { id: 8, title: 'String to Integer (atoi)', difficulty: 'Medium', category: 'String' },
      { id: 11, title: 'Container With Most Water', difficulty: 'Medium', category: 'Array' },
      { id: 13, title: 'Roman to Integer', difficulty: 'Easy', category: 'String' },
      { id: 14, title: 'Longest Common Prefix', difficulty: 'Easy', category: 'String' },
      { id: 20, title: 'Valid Parentheses', difficulty: 'Easy', category: 'Stack' }
    ]
  },
  'Apple': {
    name: 'Apple',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    problems: [
      { id: 1, title: 'Two Sum', difficulty: 'Easy', category: 'Array' },
      { id: 2, title: 'Add Two Numbers', difficulty: 'Medium', category: 'Linked List' },
      { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', category: 'String' },
      { id: 5, title: 'Longest Palindromic Substring', difficulty: 'Medium', category: 'String' },
      { id: 7, title: 'Reverse Integer', difficulty: 'Medium', category: 'Math' },
      { id: 8, title: 'String to Integer (atoi)', difficulty: 'Medium', category: 'String' },
      { id: 9, title: 'Palindrome Number', difficulty: 'Easy', category: 'Math' },
      { id: 13, title: 'Roman to Integer', difficulty: 'Easy', category: 'String' },
      { id: 14, title: 'Longest Common Prefix', difficulty: 'Easy', category: 'String' },
      { id: 20, title: 'Valid Parentheses', difficulty: 'Easy', category: 'Stack' }
    ]
  },
  'Meta': {
    name: 'Meta',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Facebook_Logo_%282019%29.svg',
    problems: [
      { id: 1, title: 'Two Sum', difficulty: 'Easy', category: 'Array' },
      { id: 2, title: 'Add Two Numbers', difficulty: 'Medium', category: 'Linked List' },
      { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', category: 'String' },
      { id: 15, title: '3Sum', difficulty: 'Medium', category: 'Array' },
      { id: 17, title: 'Letter Combinations of a Phone Number', difficulty: 'Medium', category: 'String' },
      { id: 20, title: 'Valid Parentheses', difficulty: 'Easy', category: 'Stack' },
      { id: 21, title: 'Merge Two Sorted Lists', difficulty: 'Easy', category: 'Linked List' },
      { id: 22, title: 'Generate Parentheses', difficulty: 'Medium', category: 'String' },
      { id: 23, title: 'Merge k Sorted Lists', difficulty: 'Hard', category: 'Linked List' },
      { id: 33, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', category: 'Array' }
    ]
  }
};

// API Routes
app.get('/api/companies', (req, res) => {
  res.json(Object.keys(companiesData).map(name => ({
    name,
    logo: companiesData[name].logo,
    problemCount: companiesData[name].problems.length
  })));
});

app.get('/api/companies/:companyName/problems', (req, res) => {
  const { companyName } = req.params;
  if (companiesData[companyName]) {
    res.json(companiesData[companyName].problems);
  } else {
    res.status(404).json({ error: 'Company not found' });
  }
});

app.get('/api/problems/:id', (req, res) => {
  const { id } = req.params;
  // Mock problem data - in real app, this would come from a database
  const problem = {
    id: parseInt(id),
    title: 'Sample Problem',
    difficulty: 'Medium',
    category: 'Array',
    description: 'This is a sample problem description...',
    examples: [
      {
        input: '[1,2,3]',
        output: '6',
        explanation: '1 + 2 + 3 = 6'
      }
    ],
    constraints: [
      '1 <= nums.length <= 10^4',
      '-10^4 <= nums[i] <= 10^4'
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
var functionName = function(nums) {
    
};`,
      python: `class Solution:
    def functionName(self, nums: List[int]) -> int:
        pass`,
      java: `class Solution {
    public int functionName(int[] nums) {
        
    }
}`
    }
  };
  res.json(problem);
});

// Socket.IO for real-time collaboration
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-room', (roomId) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room ${roomId}`);
  });

  socket.on('code-change', (data) => {
    socket.to(data.roomId).emit('code-update', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 