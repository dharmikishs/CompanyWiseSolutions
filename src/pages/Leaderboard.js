import React from 'react';
import { Trophy, Medal, Award } from 'lucide-react';

const Leaderboard = () => {
  const mockLeaderboard = [
    { rank: 1, username: "coding_master", solved: 150, successRate: 95, branch: "CSE" },
    { rank: 2, username: "algo_expert", solved: 120, successRate: 92, branch: "IT" },
    { rank: 3, username: "problem_solver", solved: 100, successRate: 88, branch: "CSE" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Leaderboard</h1>
          <p className="text-gray-600">Top performers from Sathyabama</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Top Performers</h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {mockLeaderboard.map((user, index) => (
              <div key={user.rank} className="p-6 flex items-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-full mr-4">
                  {index === 0 && <Trophy className="w-8 h-8 text-yellow-500" />}
                  {index === 1 && <Medal className="w-8 h-8 text-gray-400" />}
                  {index === 2 && <Award className="w-8 h-8 text-orange-500" />}
                  {index > 2 && <span className="text-lg font-bold text-gray-600">#{user.rank}</span>}
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900">{user.username}</h3>
                  <p className="text-sm text-gray-500">{user.branch}</p>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">{user.solved} problems</p>
                  <p className="text-sm text-gray-500">{user.successRate}% success rate</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard; 