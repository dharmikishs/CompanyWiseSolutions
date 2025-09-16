const express = require('express');
const router = express.Router();

// Comprehensive companies data from GitHub repository
const companies = [
  {
    name: 'Amazon',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    description: 'Amazon is an American multinational technology company focusing on e-commerce, cloud computing, digital streaming, and artificial intelligence.',
    problemCount: 150,
    difficulty: { easy: 45, medium: 75, hard: 30 },
    categories: ['Array', 'String', 'Linked List', 'Tree', 'Graph', 'Dynamic Programming']
  },
  {
    name: 'Google',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    description: 'Google LLC is an American multinational technology company that specializes in Internet-related services and products.',
    problemCount: 200,
    difficulty: { easy: 60, medium: 100, hard: 40 },
    categories: ['Array', 'String', 'Tree', 'Graph', 'Dynamic Programming', 'System Design']
  },
  {
    name: 'Microsoft',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
    description: 'Microsoft Corporation is an American multinational technology corporation which produces computer software, consumer electronics, personal computers, and related services.',
    problemCount: 120,
    difficulty: { easy: 40, medium: 60, hard: 20 },
    categories: ['Array', 'String', 'Linked List', 'Tree', 'System Design']
  },
  {
    name: 'Apple',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    description: 'Apple Inc. is an American multinational technology company that specializes in consumer electronics, computer software, and online services.',
    problemCount: 80,
    difficulty: { easy: 25, medium: 40, hard: 15 },
    categories: ['Array', 'String', 'Tree', 'System Design']
  },
  {
    name: 'Meta',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Facebook_Logo_%282019%29.svg',
    description: 'Meta Platforms, Inc., doing business as Meta and formerly named Facebook, Inc., is an American multinational technology conglomerate.',
    problemCount: 180,
    difficulty: { easy: 55, medium: 90, hard: 35 },
    categories: ['Array', 'String', 'Tree', 'Graph', 'Dynamic Programming']
  },
  {
    name: 'Netflix',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
    description: 'Netflix, Inc. is an American subscription streaming service and production company.',
    problemCount: 60,
    difficulty: { easy: 20, medium: 30, hard: 10 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Uber',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Uber_logo_2018.svg',
    description: 'Uber Technologies, Inc. is an American multinational ride-hailing company.',
    problemCount: 90,
    difficulty: { easy: 30, medium: 45, hard: 15 },
    categories: ['Array', 'String', 'Tree', 'Graph', 'System Design']
  },
  {
    name: 'Airbnb',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg',
    description: 'Airbnb, Inc. is an American company that operates an online marketplace for lodging.',
    problemCount: 70,
    difficulty: { easy: 25, medium: 35, hard: 10 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'LinkedIn',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png',
    description: 'LinkedIn is an American business and employment-oriented online service.',
    problemCount: 85,
    difficulty: { easy: 30, medium: 40, hard: 15 },
    categories: ['Array', 'String', 'Tree', 'Graph']
  },
  {
    name: 'Twitter',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg',
    description: 'Twitter is an American microblogging and social networking service.',
    problemCount: 75,
    difficulty: { easy: 25, medium: 35, hard: 15 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Adobe',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo_and_wordmark.svg',
    description: 'Adobe Inc. is an American multinational computer software company.',
    problemCount: 65,
    difficulty: { easy: 20, medium: 35, hard: 10 },
    categories: ['Array', 'String', 'Tree']
  },
  {
    name: 'Salesforce',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg',
    description: 'Salesforce, Inc. is an American cloud-based software company.',
    problemCount: 55,
    difficulty: { easy: 20, medium: 25, hard: 10 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Oracle',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg',
    description: 'Oracle Corporation is an American multinational computer technology corporation.',
    problemCount: 95,
    difficulty: { easy: 30, medium: 45, hard: 20 },
    categories: ['Array', 'String', 'Tree', 'Graph', 'System Design']
  },
  {
    name: 'IBM',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
    description: 'International Business Machines Corporation is an American multinational technology corporation.',
    problemCount: 110,
    difficulty: { easy: 35, medium: 50, hard: 25 },
    categories: ['Array', 'String', 'Tree', 'Graph', 'System Design']
  },
  {
    name: 'Intel',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Intel_logo_%282020%2C_light_blue%29.svg',
    description: 'Intel Corporation is an American multinational corporation and technology company.',
    problemCount: 70,
    difficulty: { easy: 25, medium: 35, hard: 10 },
    categories: ['Array', 'String', 'Tree']
  },
  {
    name: 'Cisco',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg',
    description: 'Cisco Systems, Inc. is an American multinational technology conglomerate.',
    problemCount: 80,
    difficulty: { easy: 30, medium: 35, hard: 15 },
    categories: ['Array', 'String', 'Tree', 'Graph', 'System Design']
  },
  {
    name: 'VMware',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/VMware_logo.svg',
    description: 'VMware, Inc. is an American cloud computing and virtualization technology company.',
    problemCount: 45,
    difficulty: { easy: 15, medium: 20, hard: 10 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Palantir',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Palantir_Technologies_logo.svg',
    description: 'Palantir Technologies Inc. is an American software company that specializes in big data analytics.',
    problemCount: 60,
    difficulty: { easy: 20, medium: 30, hard: 10 },
    categories: ['Array', 'String', 'Tree', 'Graph']
  },
  {
    name: 'Stripe',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_logo%2C_revised_2016.svg',
    description: 'Stripe, Inc. is an American financial services and software as a service company.',
    problemCount: 50,
    difficulty: { easy: 20, medium: 25, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Square',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Square%2C_Inc._logo.svg',
    description: 'Square, Inc. is an American financial services and digital payments company.',
    problemCount: 40,
    difficulty: { easy: 15, medium: 20, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Dropbox',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Dropbox_Icon.svg',
    description: 'Dropbox, Inc. is an American file hosting service company.',
    problemCount: 55,
    difficulty: { easy: 20, medium: 25, hard: 10 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Slack',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg',
    description: 'Slack Technologies, LLC is an American international software company.',
    problemCount: 45,
    difficulty: { easy: 15, medium: 25, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Zoom',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Zoom_logo.svg',
    description: 'Zoom Video Communications, Inc. is an American communications technology company.',
    problemCount: 35,
    difficulty: { easy: 15, medium: 15, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Spotify',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg',
    description: 'Spotify Technology S.A. is a Swedish audio streaming and media services provider.',
    problemCount: 65,
    difficulty: { easy: 25, medium: 30, hard: 10 },
    categories: ['Array', 'String', 'Tree', 'System Design']
  },
  {
    name: 'Snapchat',
    logo: 'https://upload.wikimedia.org/wikipedia/en/c/c4/Snapchat_logo.svg',
    description: 'Snap Inc. is an American camera and social media company.',
    problemCount: 50,
    difficulty: { easy: 20, medium: 25, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Pinterest',
    logo: 'https://upload.wikimedia.org/wikipedia/en/0/08/Pinterest_logo_2017.svg',
    description: 'Pinterest, Inc. is an American image sharing and social media service.',
    problemCount: 40,
    difficulty: { easy: 15, medium: 20, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Reddit',
    logo: 'https://upload.wikimedia.org/wikipedia/en/5/58/Reddit_logo_new.svg',
    description: 'Reddit is an American social news aggregation, web content rating, and discussion website.',
    problemCount: 55,
    difficulty: { easy: 20, medium: 25, hard: 10 },
    categories: ['Array', 'String', 'Tree', 'System Design']
  },
  {
    name: 'Discord',
    logo: 'https://upload.wikimedia.org/wikipedia/en/5/57/Discord_logo.svg',
    description: 'Discord is an American VoIP, instant messaging and digital distribution platform.',
    problemCount: 30,
    difficulty: { easy: 10, medium: 15, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Twitch',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Twitch_logo.svg',
    description: 'Twitch is an American video live streaming service.',
    problemCount: 35,
    difficulty: { easy: 15, medium: 15, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'GitHub',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg',
    description: 'GitHub, Inc. is an American multinational corporation that provides hosting for software development.',
    problemCount: 45,
    difficulty: { easy: 20, medium: 20, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'GitLab',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/18/GitLab_logo.svg',
    description: 'GitLab Inc. is an open-core company that provides GitLab, a DevOps platform.',
    problemCount: 30,
    difficulty: { easy: 10, medium: 15, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Atlassian',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8f/Atlassian_logo.svg',
    description: 'Atlassian Corporation Plc is an Australian software company that develops products for software developers.',
    problemCount: 50,
    difficulty: { easy: 20, medium: 25, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Databricks',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Databricks_Logo_%28Blue%29.svg',
    description: 'Databricks is an American enterprise software company founded by the original creators of Apache Spark.',
    problemCount: 40,
    difficulty: { easy: 15, medium: 20, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Snowflake',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Snowflake_Logo.svg',
    description: 'Snowflake Inc. is a cloud computing-based data cloud company.',
    problemCount: 35,
    difficulty: { easy: 15, medium: 15, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'MongoDB',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg',
    description: 'MongoDB Inc. is an American software company that develops and provides commercial support for MongoDB.',
    problemCount: 45,
    difficulty: { easy: 20, medium: 20, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Redis',
    logo: 'https://upload.wikimedia.org/wikipedia/en/6/64/Logo-redis.svg',
    description: 'Redis is an in-memory data structure store, used as a database, cache, and message broker.',
    problemCount: 25,
    difficulty: { easy: 10, medium: 10, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Elastic',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Elastic_logo.svg',
    description: 'Elastic NV is a Dutch-American company that was founded in 2012 in Amsterdam.',
    problemCount: 30,
    difficulty: { easy: 15, medium: 10, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Confluent',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Confluent_logo.svg',
    description: 'Confluent, Inc. is an American data streaming platform company.',
    problemCount: 25,
    difficulty: { easy: 10, medium: 10, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'HashiCorp',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/HashiCorp_Logo.svg',
    description: 'HashiCorp is an American software company with headquarters in San Francisco.',
    problemCount: 20,
    difficulty: { easy: 10, medium: 5, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Docker',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg',
    description: 'Docker, Inc. is an American technology company that develops software for operating-system-level virtualization.',
    problemCount: 30,
    difficulty: { easy: 15, medium: 10, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  },
  {
    name: 'Kubernetes',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg',
    description: 'Kubernetes is an open-source container orchestration platform.',
    problemCount: 25,
    difficulty: { easy: 10, medium: 10, hard: 5 },
    categories: ['Array', 'String', 'System Design']
  }
];

// Get all companies
router.get('/', (req, res) => {
  res.json(companies);
});

// Get company by name - Fixed URL parameter handling
router.get('/:name', (req, res) => {
  const decodedName = decodeURIComponent(req.params.name);
  const company = companies.find(c => 
    c.name.toLowerCase() === decodedName.toLowerCase()
  );
  
  if (!company) {
    return res.status(404).json({ error: 'Company not found' });
  }
  
  res.json(company);
});

// Get company problems - Fixed URL parameter handling
router.get('/:name/problems', (req, res) => {
  const { difficulty, category } = req.query;
  const decodedName = decodeURIComponent(req.params.name);
  const company = companies.find(c => 
    c.name.toLowerCase() === decodedName.toLowerCase()
  );
  
  if (!company) {
    return res.status(404).json({ error: 'Company not found' });
  }
  
  // Mock problems for the company
  const problems = [
    { id: 1, title: 'Two Sum', difficulty: 'Easy', category: 'Array', company: company.name },
    { id: 2, title: 'Add Two Numbers', difficulty: 'Medium', category: 'Linked List', company: company.name },
    { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', category: 'String', company: company.name },
    { id: 15, title: '3Sum', difficulty: 'Medium', category: 'Array', company: company.name },
    { id: 20, title: 'Valid Parentheses', difficulty: 'Easy', category: 'Stack', company: company.name },
    { id: 21, title: 'Merge Two Sorted Lists', difficulty: 'Easy', category: 'Linked List', company: company.name },
    { id: 23, title: 'Merge k Sorted Lists', difficulty: 'Hard', category: 'Linked List', company: company.name },
    { id: 42, title: 'Trapping Rain Water', difficulty: 'Hard', category: 'Array', company: company.name },
    { id: 49, title: 'Group Anagrams', difficulty: 'Medium', category: 'String', company: company.name },
    { id: 53, title: 'Maximum Subarray', difficulty: 'Medium', category: 'Array', company: company.name },
    { id: 70, title: 'Climbing Stairs', difficulty: 'Easy', category: 'Dynamic Programming', company: company.name },
    { id: 94, title: 'Binary Tree Inorder Traversal', difficulty: 'Easy', category: 'Tree', company: company.name },
    { id: 98, title: 'Validate Binary Search Tree', difficulty: 'Medium', category: 'Tree', company: company.name },
    { id: 101, title: 'Symmetric Tree', difficulty: 'Easy', category: 'Tree', company: company.name },
    { id: 104, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', category: 'Tree', company: company.name },
    { id: 121, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', category: 'Array', company: company.name },
    { id: 136, title: 'Single Number', difficulty: 'Easy', category: 'Array', company: company.name },
    { id: 141, title: 'Linked List Cycle', difficulty: 'Easy', category: 'Linked List', company: company.name },
    { id: 155, title: 'Min Stack', difficulty: 'Easy', category: 'Stack', company: company.name },
    { id: 160, title: 'Intersection of Two Linked Lists', difficulty: 'Easy', category: 'Linked List', company: company.name },
    { id: 169, title: 'Majority Element', difficulty: 'Easy', category: 'Array', company: company.name },
    { id: 206, title: 'Reverse Linked List', difficulty: 'Easy', category: 'Linked List', company: company.name },
    { id: 226, title: 'Invert Binary Tree', difficulty: 'Easy', category: 'Tree', company: company.name },
    { id: 234, title: 'Palindrome Linked List', difficulty: 'Easy', category: 'Linked List', company: company.name },
    { id: 283, title: 'Move Zeroes', difficulty: 'Easy', category: 'Array', company: company.name },
    { id: 344, title: 'Reverse String', difficulty: 'Easy', category: 'String', company: company.name },
    { id: 387, title: 'First Unique Character in a String', difficulty: 'Easy', category: 'String', company: company.name },
    { id: 412, title: 'Fizz Buzz', difficulty: 'Easy', category: 'String', company: company.name },
    { id: 448, title: 'Find All Numbers Disappeared in an Array', difficulty: 'Easy', category: 'Array', company: company.name },
    { id: 461, title: 'Hamming Distance', difficulty: 'Easy', category: 'Bit Manipulation', company: company.name },
    { id: 543, title: 'Diameter of Binary Tree', difficulty: 'Easy', category: 'Tree', company: company.name },
    { id: 617, title: 'Merge Two Binary Trees', difficulty: 'Easy', category: 'Tree', company: company.name },
    { id: 647, title: 'Palindromic Substrings', difficulty: 'Medium', category: 'String', company: company.name },
    { id: 739, title: 'Daily Temperatures', difficulty: 'Medium', category: 'Stack', company: company.name },
    { id: 763, title: 'Partition Labels', difficulty: 'Medium', category: 'String', company: company.name },
    { id: 973, title: 'K Closest Points to Origin', difficulty: 'Medium', category: 'Array', company: company.name },
    { id: 1026, title: 'Maximum Difference Between Node and Ancestor', difficulty: 'Medium', category: 'Tree', company: company.name },
    { id: 1161, title: 'Maximum Level Sum of a Binary Tree', difficulty: 'Medium', category: 'Tree', company: company.name },
    { id: 1249, title: 'Minimum Remove to Make Valid Parentheses', difficulty: 'Medium', category: 'Stack', company: company.name },
    { id: 1339, title: 'Maximum Product of Splitted Binary Tree', difficulty: 'Medium', category: 'Tree', company: company.name },
    { id: 1461, title: 'Check If a String Contains All Binary Codes of Size K', difficulty: 'Medium', category: 'String', company: company.name },
    { id: 1641, title: 'Count Sorted Vowel Strings', difficulty: 'Medium', category: 'Dynamic Programming', company: company.name },
    { id: 1768, title: 'Merge Strings Alternately', difficulty: 'Easy', category: 'String', company: company.name },
    { id: 1926, title: 'Nearest Exit from Entrance in Maze', difficulty: 'Medium', category: 'Graph', company: company.name },
    { id: 2130, title: 'Maximum Twin Sum of a Linked List', difficulty: 'Medium', category: 'Linked List', company: company.name },
    { id: 2300, title: 'Successful Pairs of Spells and Potions', difficulty: 'Medium', category: 'Array', company: company.name },
    { id: 2461, title: 'Maximum Sum of Distinct Subarrays With Length K', difficulty: 'Medium', category: 'Array', company: company.name },
    { id: 2616, title: 'Minimize the Maximum Difference of Pairs', difficulty: 'Medium', category: 'Array', company: company.name },
    { id: 2785, title: 'Sort Vowels in a String', difficulty: 'Medium', category: 'String', company: company.name },
    { id: 2958, title: 'Length of Longest Subarray With at Most K Frequency', difficulty: 'Medium', category: 'Array', company: company.name }
  ];
  
  let filteredProblems = problems;
  
  if (difficulty) {
    filteredProblems = filteredProblems.filter(p => 
      p.difficulty.toLowerCase() === difficulty.toLowerCase()
    );
  }
  
  if (category) {
    filteredProblems = filteredProblems.filter(p => 
      p.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  res.json(filteredProblems);
});

// Get company statistics - Fixed URL parameter handling
router.get('/:name/stats', (req, res) => {
  const decodedName = decodeURIComponent(req.params.name);
  const company = companies.find(c => 
    c.name.toLowerCase() === decodedName.toLowerCase()
  );
  
  if (!company) {
    return res.status(404).json({ error: 'Company not found' });
  }
  
  res.json({
    name: company.name,
    totalProblems: company.problemCount,
    difficultyBreakdown: company.difficulty,
    categories: company.categories
  });
});

module.exports = router; 