import { CodingActivity, Theme } from '../App';
import { ChevronRight, Github, Code, Linkedin, TrendingUp, CheckCircle, XCircle } from 'lucide-react';

type CodingViewProps = {
  codingActivity: CodingActivity;
  theme: Theme;
};

export function CodingView({ codingActivity, theme }: CodingViewProps) {
  const isDark = theme === 'dark';
  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);
    const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const day = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `${day} ${time}`;
  };

  return (
    <div className="p-6 max-w-[1400px]">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-2">
          <ChevronRight className="w-3 h-3" />
          <span>CODING_ACTIVITY</span>
        </div>
        <h1 className="text-2xl font-mono text-gray-200">Daily Coding Tracker</h1>
      </div>

      {/* Activity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* GitHub */}
        <div className="bg-[#161B22] border border-gray-800">
          <div className="bg-[#0D1117] border-b border-gray-800 px-4 py-3 flex items-center gap-3">
            <Github className="w-5 h-5 text-gray-400" />
            <span className="font-mono text-sm text-gray-300">GitHub</span>
          </div>
          <div className="p-5">
            <div className="mb-4">
              <div className="text-xs font-mono text-gray-500 mb-2">TODAY_COMMITS</div>
              <div className="text-4xl font-mono text-[#00D9FF]">
                {codingActivity.github.todayCommits}
              </div>
            </div>
            <div className="space-y-3 text-sm font-mono">
              <div className="flex justify-between">
                <span className="text-gray-500">streak</span>
                <span className="text-[#10B981]">{codingActivity.github.streak} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">last_commit</span>
                <span className="text-gray-400 text-xs">{formatDateTime(codingActivity.github.lastCommit)}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-800">
              <div className="text-xs font-mono text-gray-600">
                {codingActivity.github.todayCommits > 0 ? '✓ Active today' : '○ No commits yet'}
              </div>
            </div>
          </div>
        </div>

        {/* LeetCode */}
        <div className="bg-[#161B22] border border-gray-800">
          <div className="bg-[#0D1117] border-b border-gray-800 px-4 py-3 flex items-center gap-3">
            <Code className="w-5 h-5 text-gray-400" />
            <span className="font-mono text-sm text-gray-300">LeetCode</span>
          </div>
          <div className="p-5">
            <div className="mb-4">
              <div className="text-xs font-mono text-gray-500 mb-2">DAILY_PROBLEM</div>
              <div className="flex items-center gap-2">
                {codingActivity.leetcode.solvedToday ? (
                  <CheckCircle className="w-8 h-8 text-[#10B981]" />
                ) : (
                  <XCircle className="w-8 h-8 text-[#EF4444]" />
                )}
                <span className="text-2xl font-mono text-gray-300">
                  {codingActivity.leetcode.solvedToday ? 'Solved' : 'Pending'}
                </span>
              </div>
            </div>
            <div className="space-y-3 text-sm font-mono">
              <div className="flex justify-between">
                <span className="text-gray-500">streak</span>
                <span className="text-[#F59E0B]">{codingActivity.leetcode.streak} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">total_solved</span>
                <span className="text-gray-400">{codingActivity.leetcode.totalSolved}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-800">
              <div className="text-xs font-mono text-gray-600">
                {codingActivity.leetcode.solvedToday ? '✓ Daily complete' : '○ Complete your daily'}
              </div>
            </div>
          </div>
        </div>

        {/* LinkedIn */}
        <div className="bg-[#161B22] border border-gray-800">
          <div className="bg-[#0D1117] border-b border-gray-800 px-4 py-3 flex items-center gap-3">
            <Linkedin className="w-5 h-5 text-gray-400" />
            <span className="font-mono text-sm text-gray-300">LinkedIn</span>
          </div>
          <div className="p-5">
            <div className="mb-4">
              <div className="text-xs font-mono text-gray-500 mb-2">WEEKLY_POSTS</div>
              <div className="text-4xl font-mono text-[#7C3AED]">
                {codingActivity.linkedin.postsThisWeek}
              </div>
            </div>
            <div className="space-y-3 text-sm font-mono">
              <div className="flex justify-between">
                <span className="text-gray-500">target</span>
                <span className="text-gray-400">3 / week</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">last_activity</span>
                <span className="text-gray-400 text-xs">{formatDateTime(codingActivity.linkedin.lastActivity)}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-800">
              <div className="text-xs font-mono text-gray-600">
                {codingActivity.linkedin.postsThisWeek >= 3 ? '✓ Weekly goal met' : '○ Post more this week'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Streak Visualizations */}
      <div className="bg-[#161B22] border border-gray-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-[#00D9FF]" />
          <h2 className="font-mono text-sm text-gray-400">STREAK_STATUS</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono text-gray-500">github.streak</span>
              <span className="text-sm font-mono text-[#00D9FF]">{codingActivity.github.streak} days</span>
            </div>
            <div className="h-2 bg-[#0D1117]">
              <div 
                className="h-full bg-[#00D9FF] transition-all"
                style={{ width: `${Math.min((codingActivity.github.streak / 30) * 100, 100)}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono text-gray-500">leetcode.streak</span>
              <span className="text-sm font-mono text-[#F59E0B]">{codingActivity.leetcode.streak} days</span>
            </div>
            <div className="h-2 bg-[#0D1117]">
              <div 
                className="h-full bg-[#F59E0B] transition-all"
                style={{ width: `${Math.min((codingActivity.leetcode.streak / 30) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Command Output Style Stats */}
      <div className="mt-6 bg-[#0D1117] border border-gray-800 font-mono text-sm">
        <div className="bg-[#161B22] border-b border-gray-800 px-4 py-2">
          <span className="text-xs text-gray-500">coding_stats.summary()</span>
        </div>
        <div className="p-4 space-y-1 text-xs">
          <div className="text-gray-500">
            <span className="text-[#00D9FF]">$</span> Total GitHub commits today: 
            <span className="text-[#10B981] ml-2">{codingActivity.github.todayCommits}</span>
          </div>
          <div className="text-gray-500">
            <span className="text-[#00D9FF]">$</span> LeetCode problems solved: 
            <span className="text-[#10B981] ml-2">{codingActivity.leetcode.totalSolved}</span>
          </div>
          <div className="text-gray-500">
            <span className="text-[#00D9FF]">$</span> LinkedIn posts this week: 
            <span className="text-[#10B981] ml-2">{codingActivity.linkedin.postsThisWeek}</span>
          </div>
          <div className="text-gray-500 mt-3">
            <span className="text-[#00D9FF]">$</span> Status: 
            <span className="text-[#10B981] ml-2">
              {codingActivity.github.todayCommits > 0 && codingActivity.leetcode.solvedToday 
                ? 'All systems operational ✓' 
                : 'Action required ○'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}