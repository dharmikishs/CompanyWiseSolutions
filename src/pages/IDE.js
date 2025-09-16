import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Editor from '@monaco-editor/react';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  Play,
  Save,
  RotateCcw,
  Settings,
  CheckCircle,
  XCircle,
  Clock,
  Zap,
  FileText,
  Code as CodeIcon,
  Terminal,
  Eye,
  EyeOff
} from 'lucide-react';

const IDE = () => {
  const { problemId } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();
  
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState(null);
  const [showProblem, setShowProblem] = useState(true);
  const [showOutput, setShowOutput] = useState(false);
  const [theme, setTheme] = useState('vs-dark');
  const [fontSize, setFontSize] = useState(14);
  
  const editorRef = useRef(null);

  useEffect(() => {
    fetchProblem();
  }, [problemId]);

  const fetchProblem = async () => {
    try {
      const response = await axios.get(`/problems/${problemId}`);
      setProblem(response.data);
      setCode(response.data.starterCode[language] || response.data.starterCode.javascript);
    } catch (error) {
      toast.error('Failed to load problem');
      navigate('/companies');
    }
  };

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    if (problem?.starterCode[newLanguage]) {
      setCode(problem.starterCode[newLanguage]);
    }
  };

  const runCode = async () => {
    if (!code.trim()) {
      toast.error('Please write some code first');
      return;
    }

    setIsRunning(true);
    setShowOutput(true);
    
    try {
      const response = await axios.post(`/problems/${problemId}/submit`, {
        code,
        language,
        problemId: parseInt(problemId)
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setResults(response.data);
      
      if (response.data.success) {
        toast.success('All test cases passed!');
      } else {
        toast.error('Some test cases failed');
      }
    } catch (error) {
      toast.error('Failed to run code');
      setResults({
        success: false,
        results: [],
        statistics: { totalTestCases: 0, passedTestCases: 0 }
      });
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    if (problem?.starterCode[language]) {
      setCode(problem.starterCode[language]);
    }
    setResults(null);
    setShowOutput(false);
  };

  const saveSubmission = async () => {
    if (!results) {
      toast.error('Run your code first');
      return;
    }

    try {
      await axios.post('/submissions', {
        userId: user.id,
        problemId: parseInt(problemId),
        code,
        language,
        status: results.success ? 'accepted' : 'wrong_answer',
        executionTime: results.statistics.totalExecutionTime,
        memoryUsed: results.statistics.averageMemoryUsage
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success('Submission saved!');
    } catch (error) {
      toast.error('Failed to save submission');
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (!problem) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/companies')}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ← Back to Companies
            </button>
            <div className="h-6 w-px bg-gray-600"></div>
            <h1 className="text-xl font-semibold text-white">{problem.title}</h1>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="bg-gray-700 text-white px-3 py-1 rounded border border-gray-600"
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
            </select>
            
            <button
              onClick={() => setTheme(theme === 'vs-dark' ? 'light' : 'vs-dark')}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex h-screen">
        {/* Problem Description */}
        {showProblem && (
          <div className="w-1/3 bg-white overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Problem Description</h2>
                <button
                  onClick={() => setShowProblem(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
              
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-6">{problem.description}</p>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Examples:</h3>
                {problem.examples.map((example, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg mb-4">
                    <div className="mb-2">
                      <strong>Input:</strong> <code className="bg-gray-200 px-2 py-1 rounded">{example.input}</code>
                    </div>
                    <div className="mb-2">
                      <strong>Output:</strong> <code className="bg-gray-200 px-2 py-1 rounded">{example.output}</code>
                    </div>
                    {example.explanation && (
                      <div>
                        <strong>Explanation:</strong> <span className="text-gray-600">{example.explanation}</span>
                      </div>
                    )}
                  </div>
                ))}
                
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Constraints:</h3>
                <ul className="list-disc list-inside text-gray-700 mb-6">
                  {problem.constraints.map((constraint, index) => (
                    <li key={index}>{constraint}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Code Editor */}
        <div className={`${showProblem ? 'w-1/2' : 'w-2/3'} bg-gray-900`}>
          <div className="h-full">
            <Editor
              height="100%"
              language={language}
              theme={theme}
              value={code}
              onChange={setCode}
              onMount={handleEditorDidMount}
              options={{
                fontSize,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                wordWrap: 'on',
                lineNumbers: 'on',
                roundedSelection: false,
                scrollbar: {
                  vertical: 'visible',
                  horizontal: 'visible'
                }
              }}
            />
          </div>
        </div>

        {/* Output Panel */}
        <div className={`${showProblem ? 'w-1/6' : 'w-1/3'} bg-gray-800 border-l border-gray-700 flex flex-col`}>
          {/* Toolbar */}
          <div className="bg-gray-700 p-4 border-b border-gray-600">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Output</h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowProblem(!showProblem)}
                  className="text-gray-400 hover:text-white transition-colors"
                  title={showProblem ? 'Hide Problem' : 'Show Problem'}
                >
                  {showProblem ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={runCode}
                disabled={isRunning}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-3 py-2 rounded text-sm font-medium transition-colors flex items-center justify-center space-x-1"
              >
                <Play className="w-4 h-4" />
                <span>{isRunning ? 'Running...' : 'Run'}</span>
              </button>
              
              <button
                onClick={resetCode}
                className="bg-gray-600 hover:bg-gray-500 text-white px-3 py-2 rounded text-sm font-medium transition-colors"
                title="Reset Code"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              
              <button
                onClick={saveSubmission}
                disabled={!results}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-3 py-2 rounded text-sm font-medium transition-colors"
                title="Save Submission"
              >
                <Save className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1 overflow-y-auto p-4">
            {!showOutput ? (
              <div className="text-center text-gray-400 mt-8">
                <CodeIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Run your code to see results</p>
              </div>
            ) : results ? (
              <div className="space-y-4">
                {/* Summary */}
                <div className={`p-4 rounded-lg ${results.success ? 'bg-green-900 text-green-100' : 'bg-red-900 text-red-100'}`}>
                  <div className="flex items-center space-x-2 mb-2">
                    {results.success ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                    <span className="font-semibold">
                      {results.success ? 'All Test Cases Passed!' : 'Some Test Cases Failed'}
                    </span>
                  </div>
                  <div className="text-sm opacity-90">
                    {results.statistics.passedTestCases} / {results.statistics.totalTestCases} test cases passed
                  </div>
                </div>

                {/* Statistics */}
                <div className="bg-gray-700 p-4 rounded-lg">
                  <h4 className="text-white font-semibold mb-3">Statistics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Execution Time:</span>
                      <span className="text-white">{results.statistics.totalExecutionTime}ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Memory Usage:</span>
                      <span className="text-white">{results.statistics.averageMemoryUsage}MB</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Success Rate:</span>
                      <span className="text-white">
                        {((results.statistics.passedTestCases / results.statistics.totalTestCases) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Test Cases */}
                <div className="bg-gray-700 p-4 rounded-lg">
                  <h4 className="text-white font-semibold mb-3">Test Cases</h4>
                  <div className="space-y-3">
                    {results.results.map((result, index) => (
                      <div key={index} className={`p-3 rounded ${result.passed ? 'bg-green-900' : 'bg-red-900'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Test Case {result.testCase}</span>
                          {result.passed ? <CheckCircle className="w-4 h-4 text-green-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
                        </div>
                        <div className="text-xs space-y-1">
                          <div><span className="text-gray-400">Input:</span> <code className="text-white">{result.input}</code></div>
                          <div><span className="text-gray-400">Expected:</span> <code className="text-white">{result.expectedOutput}</code></div>
                          <div><span className="text-gray-400">Actual:</span> <code className="text-white">{result.actualOutput}</code></div>
                          <div><span className="text-gray-400">Time:</span> <span className="text-white">{result.executionTime.toFixed(2)}ms</span></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-400 mt-8">
                <Terminal className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Running code...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IDE; 