import { Task, Subject } from '../App';
import { ChevronRight, AlertTriangle, Clock } from 'lucide-react';

type DeadlinesViewProps = {
  tasks: Task[];
  subjects: Subject[];
};

export function DeadlinesView({ tasks, subjects }: DeadlinesViewProps) {
  const getSubjectColor = (code: string) => {
    return subjects.find(s => s.code === code)?.color || '#6B7280';
  };

  const sortedTasks = [...tasks]
    .filter(t => t.status === 'pending')
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

  const getDaysUntil = (deadlineStr: string) => {
    const deadline = new Date(deadlineStr);
    const today = new Date();
    const diff = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const getUrgencyLevel = (days: number) => {
    if (days < 0) return { label: 'OVERDUE', color: '#EF4444', icon: AlertTriangle };
    if (days === 0) return { label: 'TODAY', color: '#EF4444', icon: AlertTriangle };
    if (days === 1) return { label: 'TOMORROW', color: '#F59E0B', icon: Clock };
    if (days <= 3) return { label: `${days}D`, color: '#F59E0B', icon: Clock };
    if (days <= 7) return { label: `${days}D`, color: '#00D9FF', icon: Clock };
    return { label: `${days}D`, color: '#6B7280', icon: Clock };
  };

  return (
    <div className="p-6 max-w-[1400px]">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-2">
          <ChevronRight className="w-3 h-3" />
          <span>DEADLINE_TRACKER</span>
        </div>
        <h1 className="text-2xl font-mono text-gray-200">Upcoming Deadlines</h1>
        <div className="text-xs font-mono text-gray-600 mt-1">
          {sortedTasks.length} pending tasks sorted by urgency
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-3">
        {sortedTasks.length > 0 ? (
          sortedTasks.map((task, index) => {
            const daysUntil = getDaysUntil(task.deadline);
            const urgency = getUrgencyLevel(daysUntil);
            const Icon = urgency.icon;

            return (
              <div
                key={task.id}
                className="bg-[#161B22] border border-gray-800 hover:border-gray-700 transition-colors"
              >
                <div className="p-4">
                  <div className="flex items-start gap-4">
                    {/* Timeline indicator */}
                    <div className="flex flex-col items-center">
                      <div 
                        className="w-8 h-8 border-2 flex items-center justify-center"
                        style={{ borderColor: urgency.color }}
                      >
                        <Icon className="w-4 h-4" style={{ color: urgency.color }} />
                      </div>
                      {index < sortedTasks.length - 1 && (
                        <div className="w-0.5 h-8 bg-gray-800 mt-2"></div>
                      )}
                    </div>

                    {/* Task info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span 
                            className="px-2 py-0.5 text-xs font-mono font-bold border"
                            style={{ 
                              color: getSubjectColor(task.subject),
                              borderColor: getSubjectColor(task.subject)
                            }}
                          >
                            {task.subject}
                          </span>
                          <span className="text-gray-300 font-medium">{task.title}</span>
                        </div>
                        <span 
                          className="px-3 py-1 text-xs font-mono font-bold whitespace-nowrap"
                          style={{ 
                            color: urgency.color,
                            backgroundColor: `${urgency.color}15`,
                            border: `1px solid ${urgency.color}40`
                          }}
                        >
                          {urgency.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 text-xs font-mono text-gray-500">
                        <span>type: <span className="text-gray-400">{task.type.toLowerCase()}</span></span>
                        <span>deadline: <span className="text-[#F59E0B]">{task.deadline}</span></span>
                        {daysUntil >= 0 && (
                          <span>time_remaining: <span className="text-gray-400">{daysUntil} days</span></span>
                        )}
                        {daysUntil < 0 && (
                          <span className="text-[#EF4444]">overdue_by: {Math.abs(daysUntil)} days</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-[#161B22] border border-gray-800 p-12 text-center">
            <div className="text-gray-600 font-mono">
              <div>// No pending deadlines</div>
              <div className="text-xs mt-2">All tasks completed</div>
            </div>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-[#161B22] border border-gray-800 p-4">
          <div className="text-xs font-mono text-gray-500 mb-2">CRITICAL</div>
          <div className="text-2xl font-mono text-[#EF4444]">
            {sortedTasks.filter(t => getDaysUntil(t.deadline) <= 1).length}
          </div>
        </div>
        <div className="bg-[#161B22] border border-gray-800 p-4">
          <div className="text-xs font-mono text-gray-500 mb-2">THIS_WEEK</div>
          <div className="text-2xl font-mono text-[#F59E0B]">
            {sortedTasks.filter(t => getDaysUntil(t.deadline) <= 7).length}
          </div>
        </div>
        <div className="bg-[#161B22] border border-gray-800 p-4">
          <div className="text-xs font-mono text-gray-500 mb-2">TOTAL</div>
          <div className="text-2xl font-mono text-[#00D9FF]">
            {sortedTasks.length}
          </div>
        </div>
        <div className="bg-[#161B22] border border-gray-800 p-4">
          <div className="text-xs font-mono text-gray-500 mb-2">COMPLETED</div>
          <div className="text-2xl font-mono text-[#10B981]">
            {tasks.filter(t => t.status === 'completed').length}
          </div>
        </div>
      </div>
    </div>
  );
}
