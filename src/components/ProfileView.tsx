import { ChevronRight, User, Award, Code2, BookOpen, Download, Upload, Settings, Github, Linkedin } from 'lucide-react';
import { Theme, Task, Subject, CodingActivity } from '../App';
import { useState } from 'react';

type ProfileViewProps = {
  theme: Theme;
  tasks: Task[];
  subjects: Subject[];
  codingActivity: CodingActivity;
};

export function ProfileView({ theme, tasks, subjects, codingActivity }: ProfileViewProps) {
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState<'overview' | 'stats' | 'settings'>('overview');

  // Student Profile Data (mock)
  const studentProfile = {
    name: 'Alex Kumar',
    rollNumber: 'ENG2022001',
    branch: 'Computer Science & Engineering',
    semester: '6th Semester',
    batch: '2022-2026',
    email: 'alex.kumar@university.edu',
    cgpa: 8.7,
  };

  // Calculate stats
  const academicStats = {
    totalTasks: tasks.length,
    completedTasks: tasks.filter(t => t.status === 'completed').length,
    pendingTasks: tasks.filter(t => t.status === 'pending').length,
    completionRate: tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100) : 0,
    assignments: tasks.filter(t => t.type === 'Assignment').length,
    labs: tasks.filter(t => t.type === 'Lab').length,
    exams: tasks.filter(t => t.type === 'Exam').length,
  };

  const codingStats = {
    githubCommits: codingActivity.github.todayCommits,
    githubStreak: codingActivity.github.streak,
    leetcodeSolved: codingActivity.leetcode.totalSolved,
    leetcodeStreak: codingActivity.leetcode.streak,
    linkedinPosts: codingActivity.linkedin.postsThisWeek,
  };

  const handleExportData = () => {
    const data = {
      profile: studentProfile,
      tasks,
      subjects,
      codingActivity,
      exportDate: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eng-dashboard-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  return (
    <div className="p-6 max-w-[1400px]">
      {/* Header */}
      <div className="mb-6">
        <div className={`flex items-center gap-2 text-xs font-mono ${isDark ? 'text-gray-500' : 'text-gray-600'} mb-2`}>
          <ChevronRight className="w-3 h-3" />
          <span>USER_PROFILE</span>
        </div>
        <h1 className={`text-2xl font-mono ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>Profile & Settings</h1>
      </div>

      {/* Tabs */}
      <div className={`flex gap-2 mb-6 ${isDark ? 'border-gray-800' : 'border-gray-200'} border-b`}>
        {(['overview', 'stats', 'settings'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-mono text-sm border-b-2 transition-colors ${
              activeTab === tab
                ? isDark 
                  ? 'border-[#00D9FF] text-[#00D9FF]'
                  : 'border-blue-600 text-blue-600'
                : isDark
                  ? 'border-transparent text-gray-500 hover:text-gray-300'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Profile Card */}
          <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border`}>
            <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b px-4 py-3 flex items-center gap-3`}>
              <User className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
              <span className={`font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-900'}`}>student.profile</span>
            </div>
            <div className="p-6">
              <div className="flex items-start gap-6">
                {/* Avatar */}
                <div className={`w-24 h-24 ${isDark ? 'bg-gray-700' : 'bg-gray-300'} flex items-center justify-center text-3xl font-mono ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {studentProfile.name.split(' ').map(n => n[0]).join('')}
                </div>

                {/* Info */}
                <div className="flex-1 space-y-3 font-mono text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-1`}>name</div>
                      <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>{studentProfile.name}</div>
                    </div>
                    <div>
                      <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-1`}>roll_number</div>
                      <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>{studentProfile.rollNumber}</div>
                    </div>
                    <div>
                      <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-1`}>branch</div>
                      <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>{studentProfile.branch}</div>
                    </div>
                    <div>
                      <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-1`}>semester</div>
                      <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>{studentProfile.semester}</div>
                    </div>
                    <div>
                      <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-1`}>batch</div>
                      <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>{studentProfile.batch}</div>
                    </div>
                    <div>
                      <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-1`}>cgpa</div>
                      <div className="text-[#10B981] text-lg font-bold">{studentProfile.cgpa}</div>
                    </div>
                  </div>
                  <div className={`pt-3 ${isDark ? 'border-gray-800' : 'border-gray-200'} border-t`}>
                    <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-1`}>email</div>
                    <div className={isDark ? 'text-gray-400' : 'text-gray-700'}>{studentProfile.email}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Academic Performance */}
            <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border p-4`}>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className={`w-4 h-4 ${isDark ? 'text-[#00D9FF]' : 'text-blue-600'}`} />
                <span className={`text-xs font-mono ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>ACADEMIC</span>
              </div>
              <div className="text-3xl font-mono mb-1" style={{ color: '#10B981' }}>
                {academicStats.completionRate}%
              </div>
              <div className={`text-xs font-mono ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>
                {academicStats.completedTasks}/{academicStats.totalTasks} tasks completed
              </div>
            </div>

            {/* Coding Activity */}
            <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border p-4`}>
              <div className="flex items-center gap-2 mb-3">
                <Code2 className={`w-4 h-4 ${isDark ? 'text-[#7C3AED]' : 'text-purple-600'}`} />
                <span className={`text-xs font-mono ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>CODING</span>
              </div>
              <div className="text-3xl font-mono mb-1" style={{ color: '#F59E0B' }}>
                {codingStats.leetcodeSolved}
              </div>
              <div className={`text-xs font-mono ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>
                LeetCode problems solved
              </div>
            </div>

            {/* Overall Score */}
            <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border p-4`}>
              <div className="flex items-center gap-2 mb-3">
                <Award className={`w-4 h-4 ${isDark ? 'text-[#10B981]' : 'text-green-600'}`} />
                <span className={`text-xs font-mono ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>CGPA</span>
              </div>
              <div className="text-3xl font-mono mb-1" style={{ color: '#10B981' }}>
                {studentProfile.cgpa}
              </div>
              <div className={`text-xs font-mono ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>
                cumulative grade point
              </div>
            </div>
          </div>

          {/* Connected Accounts */}
          <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border`}>
            <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b px-4 py-3`}>
              <span className={`font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-900'}`}>connected_accounts</span>
            </div>
            <div className="p-4 space-y-3">
              <div className={`flex items-center justify-between p-3 ${isDark ? 'bg-[#0D1117]' : 'bg-gray-50'}`}>
                <div className="flex items-center gap-3">
                  <Github className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                  <div className="font-mono text-sm">
                    <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>GitHub</div>
                    <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>@alexkumar_dev</div>
                  </div>
                </div>
                <div className={`text-xs font-mono px-2 py-1 ${isDark ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-green-50 text-green-700'}`}>
                  CONNECTED
                </div>
              </div>
              <div className={`flex items-center justify-between p-3 ${isDark ? 'bg-[#0D1117]' : 'bg-gray-50'}`}>
                <div className="flex items-center gap-3">
                  <Code2 className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                  <div className="font-mono text-sm">
                    <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>LeetCode</div>
                    <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>alexkumar2022</div>
                  </div>
                </div>
                <div className={`text-xs font-mono px-2 py-1 ${isDark ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-green-50 text-green-700'}`}>
                  CONNECTED
                </div>
              </div>
              <div className={`flex items-center justify-between p-3 ${isDark ? 'bg-[#0D1117]' : 'bg-gray-50'}`}>
                <div className="flex items-center gap-3">
                  <Linkedin className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                  <div className="font-mono text-sm">
                    <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>LinkedIn</div>
                    <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>alex-kumar-eng</div>
                  </div>
                </div>
                <div className={`text-xs font-mono px-2 py-1 ${isDark ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-green-50 text-green-700'}`}>
                  CONNECTED
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats Tab */}
      {activeTab === 'stats' && (
        <div className="space-y-6">
          {/* Academic Breakdown */}
          <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border`}>
            <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b px-4 py-3`}>
              <span className={`font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-900'}`}>academic_breakdown</span>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-4 font-mono text-sm">
                <div>
                  <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-2`}>assignments</div>
                  <div className={`text-2xl ${isDark ? 'text-[#00D9FF]' : 'text-blue-600'}`}>{academicStats.assignments}</div>
                </div>
                <div>
                  <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-2`}>labs</div>
                  <div className={`text-2xl ${isDark ? 'text-[#7C3AED]' : 'text-purple-600'}`}>{academicStats.labs}</div>
                </div>
                <div>
                  <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-2`}>exams</div>
                  <div className="text-2xl text-[#EF4444]">{academicStats.exams}</div>
                </div>
              </div>

              <div className={`pt-4 ${isDark ? 'border-gray-800' : 'border-gray-200'} border-t`}>
                <div className="space-y-3">
                  {subjects.map(subject => {
                    const subjectTasks = tasks.filter(t => t.subject === subject.code);
                    const completed = subjectTasks.filter(t => t.status === 'completed').length;
                    const total = subjectTasks.length;
                    const percentage = total > 0 ? (completed / total) * 100 : 0;

                    return (
                      <div key={subject.id}>
                        <div className="flex justify-between text-xs font-mono mb-2">
                          <span className={isDark ? 'text-gray-400' : 'text-gray-700'}>{subject.code}</span>
                          <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>{completed}/{total} ({Math.round(percentage)}%)</span>
                        </div>
                        <div className={`h-2 ${isDark ? 'bg-[#0D1117]' : 'bg-gray-200'}`}>
                          <div 
                            className="h-full transition-all"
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
            </div>
          </div>

          {/* Coding Stats */}
          <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border`}>
            <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b px-4 py-3`}>
              <span className={`font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-900'}`}>coding_stats</span>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-sm">
                <div className={`p-4 ${isDark ? 'bg-[#0D1117]' : 'bg-gray-50'}`}>
                  <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-2`}>github.commits</div>
                  <div className="text-2xl text-[#00D9FF]">{codingStats.githubCommits}</div>
                  <div className={`text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-500'} mt-1`}>today</div>
                </div>
                <div className={`p-4 ${isDark ? 'bg-[#0D1117]' : 'bg-gray-50'}`}>
                  <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-2`}>github.streak</div>
                  <div className="text-2xl text-[#10B981]">{codingStats.githubStreak}</div>
                  <div className={`text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-500'} mt-1`}>days</div>
                </div>
                <div className={`p-4 ${isDark ? 'bg-[#0D1117]' : 'bg-gray-50'}`}>
                  <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-2`}>leetcode.solved</div>
                  <div className="text-2xl text-[#F59E0B]">{codingStats.leetcodeSolved}</div>
                  <div className={`text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-500'} mt-1`}>total</div>
                </div>
                <div className={`p-4 ${isDark ? 'bg-[#0D1117]' : 'bg-gray-50'}`}>
                  <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'} mb-2`}>leetcode.streak</div>
                  <div className="text-2xl text-[#7C3AED]">{codingStats.leetcodeStreak}</div>
                  <div className={`text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-500'} mt-1`}>days</div>
                </div>
              </div>
            </div>
          </div>

          {/* System Output */}
          <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-white border-gray-200'} border font-mono text-sm`}>
            <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b px-4 py-2`}>
              <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>performance_summary.log</span>
            </div>
            <div className="p-4 space-y-1 text-xs">
              <div className={isDark ? 'text-gray-500' : 'text-gray-600'}>
                <span className={isDark ? 'text-[#00D9FF]' : 'text-blue-600'}>$</span> Total tasks: <span className="text-[#10B981]">{academicStats.totalTasks}</span>
              </div>
              <div className={isDark ? 'text-gray-500' : 'text-gray-600'}>
                <span className={isDark ? 'text-[#00D9FF]' : 'text-blue-600'}>$</span> Completion rate: <span className="text-[#10B981]">{academicStats.completionRate}%</span>
              </div>
              <div className={isDark ? 'text-gray-500' : 'text-gray-600'}>
                <span className={isDark ? 'text-[#00D9FF]' : 'text-blue-600'}>$</span> LeetCode solved: <span className="text-[#10B981]">{codingStats.leetcodeSolved}</span>
              </div>
              <div className={isDark ? 'text-gray-500' : 'text-gray-600'}>
                <span className={isDark ? 'text-[#00D9FF]' : 'text-blue-600'}>$</span> GitHub streak: <span className="text-[#10B981]">{codingStats.githubStreak} days</span>
              </div>
              <div className={isDark ? 'text-gray-500' : 'text-gray-600'}>
                <span className={isDark ? 'text-[#00D9FF]' : 'text-blue-600'}>$</span> CGPA: <span className="text-[#10B981]">{studentProfile.cgpa}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          {/* Data Management */}
          <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border`}>
            <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b px-4 py-3`}>
              <span className={`font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-900'}`}>data_management</span>
            </div>
            <div className="p-6 space-y-4">
              <button
                onClick={handleExportData}
                className={`w-full flex items-center justify-between p-4 ${isDark ? 'bg-[#0D1117] hover:bg-gray-800/50' : 'bg-gray-50 hover:bg-gray-100'} transition-colors font-mono text-sm`}
              >
                <div className="flex items-center gap-3">
                  <Download className={`w-5 h-5 ${isDark ? 'text-[#00D9FF]' : 'text-blue-600'}`} />
                  <div className="text-left">
                    <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>Export Data</div>
                    <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>Download all your data as JSON</div>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
              </button>

              <button
                className={`w-full flex items-center justify-between p-4 ${isDark ? 'bg-[#0D1117] hover:bg-gray-800/50' : 'bg-gray-50 hover:bg-gray-100'} transition-colors font-mono text-sm`}
              >
                <div className="flex items-center gap-3">
                  <Upload className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                  <div className="text-left">
                    <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>Import Data</div>
                    <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>Restore from backup file</div>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
              </button>
            </div>
          </div>

          {/* Preferences */}
          <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border`}>
            <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b px-4 py-3`}>
              <span className={`font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-900'}`}>preferences</span>
            </div>
            <div className="p-6 space-y-4 font-mono text-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>Notifications</div>
                  <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>Deadline reminders</div>
                </div>
                <button className={`px-4 py-1 ${isDark ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-green-50 text-green-700'} text-xs`}>
                  ENABLED
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>Focus Mode Default</div>
                  <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>Auto-hide panels</div>
                </div>
                <button className={`px-4 py-1 ${isDark ? 'bg-gray-800 text-gray-500' : 'bg-gray-200 text-gray-600'} text-xs`}>
                  DISABLED
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className={isDark ? 'text-gray-300' : 'text-gray-900'}>Weekly Summary</div>
                  <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>Email digest every Monday</div>
                </div>
                <button className={`px-4 py-1 ${isDark ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-green-50 text-green-700'} text-xs`}>
                  ENABLED
                </button>
              </div>
            </div>
          </div>

          {/* System Info */}
          <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-white border-gray-200'} border font-mono text-sm`}>
            <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b px-4 py-2`}>
              <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>system.info</span>
            </div>
            <div className="p-4 space-y-1 text-xs">
              <div className={isDark ? 'text-gray-500' : 'text-gray-600'}>
                <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>version:</span> <span className={isDark ? 'text-gray-400' : 'text-gray-700'}>1.0.0</span>
              </div>
              <div className={isDark ? 'text-gray-500' : 'text-gray-600'}>
                <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>last_sync:</span> <span className={isDark ? 'text-gray-400' : 'text-gray-700'}>{new Date().toISOString()}</span>
              </div>
              <div className={isDark ? 'text-gray-500' : 'text-gray-600'}>
                <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>storage:</span> <span className={isDark ? 'text-gray-400' : 'text-gray-700'}>local</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
