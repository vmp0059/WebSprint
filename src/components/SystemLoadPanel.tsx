import { useState } from 'react';
import { CodingActivity, Task, Theme } from '../App';

type SystemLoadPanelProps = {
  codingActivity: CodingActivity;
  tasks: Task[];
  theme: Theme;
};

type LoadLevel = {
  percentage: number;
  color: string;
  status: 'healthy' | 'overloaded' | 'critical';
  details: string[];
};

export function SystemLoadPanel({ codingActivity, tasks, theme }: SystemLoadPanelProps) {
  const isDark = theme === 'dark';
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  // Calculate Academic Load
  const calculateAcademicLoad = (): LoadLevel => {
    const pendingTasks = tasks.filter(t => t.status === 'pending');
    const urgentTasks = pendingTasks.filter(t => {
      const deadline = new Date(t.deadline);
      const today = new Date();
      const diff = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return diff <= 7;
    });

    const assignments = pendingTasks.filter(t => t.type === 'Assignment').length;
    const labs = pendingTasks.filter(t => t.type === 'Lab').length;
    const exams = pendingTasks.filter(t => t.type === 'Exam').length;

    // Calculate percentage based on pending tasks (max 10 = 100%)
    const percentage = Math.min((pendingTasks.length / 10) * 100, 100);
    
    const details = [
      assignments > 0 ? `${assignments} assignment${assignments > 1 ? 's' : ''}` : null,
      labs > 0 ? `${labs} lab${labs > 1 ? 's' : ''}` : null,
      exams > 0 ? `${exams} exam${exams > 1 ? 's' : ''}` : null,
      urgentTasks.length > 0 ? `${urgentTasks.length} due this week` : null,
    ].filter(Boolean) as string[];

    let status: 'healthy' | 'overloaded' | 'critical';
    let color: string;

    if (pendingTasks.length > 7 || exams > 1) {
      status = 'critical';
      color = '#EF4444';
    } else if (pendingTasks.length > 4 || urgentTasks.length > 3) {
      status = 'overloaded';
      color = '#F59E0B';
    } else {
      status = 'healthy';
      color = '#10B981';
    }

    return { percentage, color, status, details };
  };

  // Calculate Coding Load
  const calculateCodingLoad = (): LoadLevel => {
    const githubActive = codingActivity.github.todayCommits > 0;
    const leetcodeActive = codingActivity.leetcode.solvedToday;
    const githubStreak = codingActivity.github.streak;
    const leetcodeStreak = codingActivity.leetcode.streak;

    // Calculate based on daily activity and streak health
    let percentage = 0;
    if (githubActive) percentage += 25;
    if (leetcodeActive) percentage += 25;
    if (githubStreak >= 7) percentage += 25;
    if (leetcodeStreak >= 7) percentage += 25;

    const details = [
      `GitHub: ${codingActivity.github.todayCommits} commit${codingActivity.github.todayCommits !== 1 ? 's' : ''} today`,
      `LeetCode: ${leetcodeActive ? 'solved' : 'pending'} daily`,
      `GitHub streak: ${githubStreak} day${githubStreak !== 1 ? 's' : ''}`,
      `LeetCode streak: ${leetcodeStreak} day${leetcodeStreak !== 1 ? 's' : ''}`,
    ];

    let status: 'healthy' | 'overloaded' | 'critical';
    let color: string;

    if (!githubActive && !leetcodeActive) {
      status = 'critical';
      color = '#EF4444';
    } else if (!githubActive || !leetcodeActive) {
      status = 'overloaded';
      color = '#F59E0B';
    } else {
      status = 'healthy';
      color = '#10B981';
    }

    return { percentage, color, status, details };
  };

  // Calculate Career Prep Load
  const calculateCareerPrepLoad = (): LoadLevel => {
    const leetcodeSolved = codingActivity.leetcode.totalSolved;
    const linkedinActive = codingActivity.linkedin.postsThisWeek;
    
    // Target: 300 LeetCode problems, 3 LinkedIn posts/week
    const leetcodeProgress = Math.min((leetcodeSolved / 300) * 50, 50);
    const linkedinProgress = Math.min((linkedinActive / 3) * 50, 50);
    const percentage = leetcodeProgress + linkedinProgress;

    const details = [
      `LeetCode: ${leetcodeSolved}/300 problems`,
      `LinkedIn: ${linkedinActive}/3 posts this week`,
      leetcodeSolved >= 200 ? 'placement ready' : 'building portfolio',
    ];

    let status: 'healthy' | 'overloaded' | 'critical';
    let color: string;

    if (percentage >= 70) {
      status = 'healthy';
      color = '#10B981';
    } else if (percentage >= 40) {
      status = 'overloaded';
      color = '#F59E0B';
    } else {
      status = 'critical';
      color = '#EF4444';
    }

    return { percentage, color, status, details };
  };

  const academicLoad = calculateAcademicLoad();
  const codingLoad = calculateCodingLoad();
  const careerLoad = calculateCareerPrepLoad();

  const renderLoadBar = (label: string, load: LoadLevel, categoryKey: string) => {
    const blocks = 10;
    const filledBlocks = Math.round((load.percentage / 100) * blocks);
    
    return (
      <div
        className="relative"
        onMouseEnter={() => setHoveredCategory(categoryKey)}
        onMouseLeave={() => setHoveredCategory(null)}
      >
        <div className="font-mono text-xs text-gray-400 leading-relaxed">
          <span className="inline-block w-28">{label}</span>
          <span className="text-gray-600">[</span>
          <span style={{ color: load.color }}>
            {'█'.repeat(filledBlocks)}
          </span>
          <span className="text-gray-800">
            {'░'.repeat(blocks - filledBlocks)}
          </span>
          <span className="text-gray-600">]</span>
          <span className="ml-2 text-gray-500">{Math.round(load.percentage)}%</span>
        </div>

        {/* Tooltip */}
        {hoveredCategory === categoryKey && (
          <div className="absolute left-0 top-full mt-2 bg-[#1C2128] border border-gray-700 p-3 z-10 min-w-[250px]">
            <div className="text-[10px] font-mono text-gray-500 mb-2">LOAD_BREAKDOWN</div>
            <div className="space-y-1 text-xs font-mono text-gray-400">
              {load.details.map((detail, idx) => (
                <div key={idx} className="text-gray-400">
                  <span className="text-gray-600">•</span> {detail}
                </div>
              ))}
            </div>
            <div className="mt-2 pt-2 border-t border-gray-800 text-[10px] font-mono">
              <span className="text-gray-600">status:</span>{' '}
              <span style={{ color: load.color }}>{load.status}</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Calculate overall system health
  const overallHealth = Math.round((academicLoad.percentage + codingLoad.percentage + careerLoad.percentage) / 3);
  const getOverallStatus = () => {
    if (academicLoad.status === 'critical' || codingLoad.status === 'critical' || careerLoad.status === 'critical') {
      return { status: 'critical', color: '#EF4444' };
    }
    if (academicLoad.status === 'overloaded' || codingLoad.status === 'overloaded' || careerLoad.status === 'overloaded') {
      return { status: 'overloaded', color: '#F59E0B' };
    }
    return { status: 'healthy', color: '#10B981' };
  };

  const overallStatus = getOverallStatus();

  return (
    <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-white border-gray-200'} border p-4`}>
      {/* Header */}
      <div className={`mb-4 pb-3 ${isDark ? 'border-gray-800' : 'border-gray-200'} border-b`}>
        <div className="flex items-center justify-between mb-1">
          <h2 className={`font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-900'} tracking-wide`}>SYSTEM LOAD</h2>
          <div 
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: overallStatus.color }}
          ></div>
        </div>
        <div className={`text-[10px] font-mono ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>
          Real-time workload distribution
        </div>
      </div>

      {/* Load Bars */}
      <div className="space-y-3">
        {renderLoadBar('Academics', academicLoad, 'academics')}
        {renderLoadBar('Coding', codingLoad, 'coding')}
        {renderLoadBar('Career Prep', careerLoad, 'career')}
      </div>

      {/* System Summary */}
      <div className={`mt-4 pt-3 ${isDark ? 'border-gray-800' : 'border-gray-200'} border-t`}>
        <div className={`font-mono text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-500'} space-y-1`}>
          <div className="flex justify-between">
            <span>overall_load</span>
            <span className={isDark ? 'text-gray-500' : 'text-gray-600'}>{overallHealth}%</span>
          </div>
          <div className="flex justify-between">
            <span>system_status</span>
            <span style={{ color: overallStatus.color }}>{overallStatus.status}</span>
          </div>
        </div>
      </div>

      {/* Diagnostic Note */}
      <div className={`mt-3 p-2 ${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-gray-50 border-gray-200'} border`}>
        <div className={`text-[10px] font-mono ${isDark ? 'text-gray-600' : 'text-gray-600'} leading-relaxed`}>
          {academicLoad.status === 'critical' && (
            <div className="text-[#EF4444]">! academics throttling coding time</div>
          )}
          {codingLoad.status === 'critical' && (
            <div className="text-[#EF4444]">! daily coding practice inactive</div>
          )}
          {careerLoad.status === 'critical' && (
            <div className="text-[#EF4444]">! placement prep needs attention</div>
          )}
          {overallStatus.status === 'healthy' && (
            <div className="text-[#10B981]">✓ workload balanced</div>
          )}
          {overallStatus.status === 'overloaded' && academicLoad.status !== 'critical' && codingLoad.status !== 'critical' && (
            <div className="text-[#F59E0B]">~ rebalancing recommended</div>
          )}
        </div>
      </div>
    </div>
  );
}