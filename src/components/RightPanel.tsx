import { CodingActivity, Task, Subject, Theme } from '../App';
import { Github, Code, Linkedin, TrendingUp, AlertTriangle } from 'lucide-react';
import { SystemLoadPanel } from './SystemLoadPanel';

type RightPanelProps = {
  codingActivity: CodingActivity;
  tasks: Task[];
  subjects: Subject[];
  theme: Theme;
};

export function RightPanel({ codingActivity, tasks, subjects, theme }: RightPanelProps) {
  const isDark = theme === 'dark';
  return (
    <aside className={`hidden lg:block w-80 ${isDark ? 'border-gray-800 bg-[#0D1117]' : 'border-gray-200 bg-white'} border-l overflow-y-auto flex-shrink-0`}>
      <div className="p-4 space-y-6">
        {/* System Load Panel - NEW PRIMARY WIDGET */}
        <SystemLoadPanel codingActivity={codingActivity} tasks={tasks} theme={theme} />

        {/* Coding Activity Widgets */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-[#00D9FF] rounded-full"></div>
            <h2 className="font-mono text-xs text-gray-400">CODING_ACTIVITY</h2>
          </div>

          <div className="space-y-3">
            {/* GitHub */}
            <div className="bg-[#161B22] border border-gray-800 p-3">
              <div className="flex items-center gap-2 mb-2">
                <Github className="w-4 h-4 text-gray-400" />
                <span className="text-xs font-mono text-gray-400">GitHub</span>
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-gray-600">commits</span>
                  <span className="text-[#00D9FF]">{codingActivity.github.todayCommits}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">streak</span>
                  <span className={codingActivity.github.streak >= 7 ? 'text-[#10B981]' : 'text-[#F59E0B]'}>
                    {codingActivity.github.streak}d
                  </span>
                </div>
              </div>
              <div className="mt-2 h-1 bg-[#0D1117]">
                <div 
                  className="h-full bg-[#00D9FF]"
                  style={{ width: `${Math.min((codingActivity.github.todayCommits / 5) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            {/* LeetCode */}
            <div className="bg-[#161B22] border border-gray-800 p-3">
              <div className="flex items-center gap-2 mb-2">
                <Code className="w-4 h-4 text-gray-400" />
                <span className="text-xs font-mono text-gray-400">LeetCode</span>
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-gray-600">daily</span>
                  <span className={codingActivity.leetcode.solvedToday ? 'text-[#10B981]' : 'text-[#EF4444]'}>
                    {codingActivity.leetcode.solvedToday ? '✓' : '○'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">streak</span>
                  <span className={codingActivity.leetcode.streak >= 7 ? 'text-[#10B981]' : 'text-[#F59E0B]'}>
                    {codingActivity.leetcode.streak}d
                  </span>
                </div>
              </div>
              <div className="mt-2 text-[10px] text-gray-600">
                {codingActivity.leetcode.totalSolved} solved
              </div>
            </div>

            {/* LinkedIn */}
            <div className="bg-[#161B22] border border-gray-800 p-3">
              <div className="flex items-center gap-2 mb-2">
                <Linkedin className="w-4 h-4 text-gray-400" />
                <span className="text-xs font-mono text-gray-400">LinkedIn</span>
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-gray-600">this_week</span>
                  <span className={codingActivity.linkedin.postsThisWeek >= 3 ? 'text-[#10B981]' : 'text-[#F59E0B]'}>
                    {codingActivity.linkedin.postsThisWeek}/3
                  </span>
                </div>
              </div>
              <div className="mt-2 h-1 bg-[#0D1117]">
                <div 
                  className="h-full bg-[#7C3AED]"
                  style={{ width: `${(codingActivity.linkedin.postsThisWeek / 3) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Subject Progress */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-[#10B981] rounded-full"></div>
            <h2 className="font-mono text-xs text-gray-400">SUBJECT_PROGRESS</h2>
          </div>
          <div className="space-y-3">
            {subjects.map(subject => {
              const subjectTasks = tasks.filter(t => t.subject === subject.code);
              const completed = subjectTasks.filter(t => t.status === 'completed').length;
              const total = subjectTasks.length;
              const percentage = total > 0 ? (completed / total) * 100 : 0;
              
              return (
                <div key={subject.id}>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-gray-500">{subject.code}</span>
                    <span className="text-gray-600">{completed}/{total}</span>
                  </div>
                  <div className="h-1 bg-[#0D1117]">
                    <div 
                      className="h-full transition-all duration-300"
                      style={{ 
                        width: `${percentage}%`,
                        backgroundColor: subject.color 
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Critical Alerts */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-3 h-3 text-[#EF4444]" />
            <h2 className="font-mono text-xs text-gray-400">CRITICAL_ALERTS</h2>
          </div>
          <div className="space-y-2">
            {tasks
              .filter(t => {
                if (t.status === 'completed') return false;
                const deadline = new Date(t.deadline);
                const today = new Date();
                const diff = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                return diff <= 2 || t.type === 'Exam';
              })
              .slice(0, 3)
              .map(task => (
                <div key={task.id} className="p-2 bg-[#161B22] border border-red-900/30 text-xs font-mono">
                  <div className="text-[#EF4444] text-[10px]">{task.type.toUpperCase()}</div>
                  <div className="text-gray-400 truncate mt-1">{task.title}</div>
                  <div className="text-gray-600 text-[10px] mt-1">{task.deadline}</div>
                </div>
              ))}
            {tasks.filter(t => {
              if (t.status === 'completed') return false;
              const deadline = new Date(t.deadline);
              const today = new Date();
              const diff = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
              return diff <= 2 || t.type === 'Exam';
            }).length === 0 && (
              <div className="text-xs font-mono text-gray-600 text-center py-4">
                // All clear
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}