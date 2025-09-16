const express = require('express');
const router = express.Router();

// Mock submissions database
let submissions = [];

// Get user submissions
router.get('/user/:userId', (req, res) => {
  const { userId } = req.params;
  const userSubmissions = submissions.filter(s => s.userId === parseInt(userId));
  
  res.json(userSubmissions);
});

// Create new submission
router.post('/', (req, res) => {
  const { userId, problemId, code, language, status, executionTime, memoryUsed } = req.body;
  
  const submission = {
    id: submissions.length + 1,
    userId: parseInt(userId),
    problemId: parseInt(problemId),
    code,
    language,
    status, // 'accepted', 'wrong_answer', 'time_limit_exceeded', 'runtime_error'
    executionTime: parseFloat(executionTime),
    memoryUsed: parseFloat(memoryUsed),
    submittedAt: new Date(),
    testCases: [
      { input: '[2,7,11,15]', output: '[0,1]', passed: status === 'accepted' },
      { input: '[3,2,4]', output: '[1,2]', passed: status === 'accepted' },
      { input: '[3,3]', output: '[0,1]', passed: status === 'accepted' }
    ]
  };
  
  submissions.push(submission);
  
  res.status(201).json(submission);
});

// Get submission by ID
router.get('/:id', (req, res) => {
  const submission = submissions.find(s => s.id === parseInt(req.params.id));
  
  if (!submission) {
    return res.status(404).json({ error: 'Submission not found' });
  }
  
  res.json(submission);
});

// Get user statistics
router.get('/stats/:userId', (req, res) => {
  const { userId } = req.params;
  const userSubmissions = submissions.filter(s => s.userId === parseInt(userId));
  
  const stats = {
    totalSubmissions: userSubmissions.length,
    acceptedSubmissions: userSubmissions.filter(s => s.status === 'accepted').length,
    successRate: userSubmissions.length > 0 
      ? (userSubmissions.filter(s => s.status === 'accepted').length / userSubmissions.length * 100).toFixed(2)
      : 0,
    averageExecutionTime: userSubmissions.length > 0
      ? (userSubmissions.reduce((sum, s) => sum + s.executionTime, 0) / userSubmissions.length).toFixed(2)
      : 0,
    averageMemoryUsed: userSubmissions.length > 0
      ? (userSubmissions.reduce((sum, s) => sum + s.memoryUsed, 0) / userSubmissions.length).toFixed(2)
      : 0,
    languageBreakdown: userSubmissions.reduce((acc, s) => {
      acc[s.language] = (acc[s.language] || 0) + 1;
      return acc;
    }, {}),
    recentSubmissions: userSubmissions
      .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
      .slice(0, 10)
  };
  
  res.json(stats);
});

// Get leaderboard
router.get('/leaderboard', (req, res) => {
  const userStats = {};
  
  submissions.forEach(submission => {
    if (!userStats[submission.userId]) {
      userStats[submission.userId] = {
        userId: submission.userId,
        totalSubmissions: 0,
        acceptedSubmissions: 0,
        totalExecutionTime: 0,
        totalMemoryUsed: 0
      };
    }
    
    userStats[submission.userId].totalSubmissions++;
    if (submission.status === 'accepted') {
      userStats[submission.userId].acceptedSubmissions++;
    }
    userStats[submission.userId].totalExecutionTime += submission.executionTime;
    userStats[submission.userId].totalMemoryUsed += submission.memoryUsed;
  });
  
  const leaderboard = Object.values(userStats)
    .map(user => ({
      ...user,
      successRate: (user.acceptedSubmissions / user.totalSubmissions * 100).toFixed(2),
      averageExecutionTime: (user.totalExecutionTime / user.totalSubmissions).toFixed(2),
      averageMemoryUsed: (user.totalMemoryUsed / user.totalSubmissions).toFixed(2)
    }))
    .sort((a, b) => b.acceptedSubmissions - a.acceptedSubmissions)
    .slice(0, 20);
  
  res.json(leaderboard);
});

// Get problem statistics
router.get('/problem/:problemId/stats', (req, res) => {
  const { problemId } = req.params;
  const problemSubmissions = submissions.filter(s => s.problemId === parseInt(problemId));
  
  if (problemSubmissions.length === 0) {
    return res.json({
      totalSubmissions: 0,
      acceptedSubmissions: 0,
      successRate: 0,
      averageExecutionTime: 0,
      averageMemoryUsed: 0,
      languageBreakdown: {},
      difficultyDistribution: {}
    });
  }
  
  const stats = {
    totalSubmissions: problemSubmissions.length,
    acceptedSubmissions: problemSubmissions.filter(s => s.status === 'accepted').length,
    successRate: (problemSubmissions.filter(s => s.status === 'accepted').length / problemSubmissions.length * 100).toFixed(2),
    averageExecutionTime: (problemSubmissions.reduce((sum, s) => sum + s.executionTime, 0) / problemSubmissions.length).toFixed(2),
    averageMemoryUsed: (problemSubmissions.reduce((sum, s) => sum + s.memoryUsed, 0) / problemSubmissions.length).toFixed(2),
    languageBreakdown: problemSubmissions.reduce((acc, s) => {
      acc[s.language] = (acc[s.language] || 0) + 1;
      return acc;
    }, {}),
    statusBreakdown: problemSubmissions.reduce((acc, s) => {
      acc[s.status] = (acc[s.status] || 0) + 1;
      return acc;
    }, {})
  };
  
  res.json(stats);
});

module.exports = router; 