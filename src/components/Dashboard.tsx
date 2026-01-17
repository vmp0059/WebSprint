import { Task, Subject, ClassSession, Theme } from '../App';
import { ChevronRight, Circle, CheckCircle, Clock } from 'lucide-react';

type DashboardProps = {
  tasks: Task[];
  subjects: Subject[];
  timetable: ClassSession[];
  onToggleTask: (taskId: string) => void;
  theme: Theme;
};

export function Dashboard({ tasks, subjects, timetable, onToggleTask, theme }: DashboardProps) {
  const isDark = theme === 'dark';
  const today = new Date().toLocaleDateString('en-US', { weekday: 'short' }) as 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri';
  const todaysClasses = timetable.filter(c => c.day === today);
  const todaysTasks = tasks
    .filter(t => t.status === 'pending')
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 6);

  const getSubjectColor = (code: string) => {
    return subjects.find(s => s.code === code)?.color || '#6B7280';
  };

  const getCurrentOrNextClass = () => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    for (const cls of todaysClasses) {
      const [startHour, startMin] = cls.startTime.split(':').map(Number);
      const [endHour, endMin] = cls.endTime.split(':').map(Number);
      const startTime = startHour * 60 + startMin;
      const endTime = endHour * 60 + endMin;

      if (currentTime >= startTime && currentTime < endTime) {
        return { class: cls, status: 'current' };
      }
      if (currentTime < startTime) {
        return { class: cls, status: 'next' };
      }
    }
    return null;
  };

  const activeClass = getCurrentOrNextClass();

  return (
    <div className="p-6 max-w-[1400px]">
      {/* Header */}
      <div className="mb-6">
        <div className={`flex items-center gap-2 text-xs font-mono ${isDark ? 'text-gray-500' : 'text-gray-600'} mb-2`}>
          <ChevronRight className="w-3 h-3" />
          <span>ACTIVE_SESSION</span>
        </div>
        <h1 className={`text-2xl font-mono ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>Today's Overview</h1>
        <div className={`text-xs font-mono ${isDark ? 'text-gray-600' : 'text-gray-500'} mt-1`}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Active/Next Class Highlight */}
      {activeClass && (
        <div className={`mb-6 ${isDark ? 'bg-[#161B22] border-[#00D9FF]/30' : 'bg-blue-50 border-blue-200'} border-2 p-4`}>
          <div className="flex items-center gap-2 mb-2">
            <Clock className={`w-4 h-4 ${isDark ? 'text-[#00D9FF]' : 'text-blue-600'}`} />
            <span className={`text-xs font-mono ${isDark ? 'text-[#00D9FF]' : 'text-blue-600'}`}>
              {activeClass.status === 'current' ? 'CURRENT_CLASS' : 'NEXT_CLASS'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span 
                className="px-3 py-1 text-sm font-mono font-bold border"
                style={{ 
                  color: getSubjectColor(activeClass.class.subject),
                  borderColor: getSubjectColor(activeClass.class.subject)
                }}
              >
                {activeClass.class.subject}
              </span>
              <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-900'}`}>{activeClass.class.type}</span>
            </div>
            <div className={`text-sm font-mono ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {activeClass.class.startTime} - {activeClass.class.endTime} • {activeClass.class.room}
            </div>
          </div>
        </div>
      )}

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Classes */}
        <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-white border-gray-200'} border`}>
          {/* Header */}
          <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b px-4 py-2 flex items-center justify-between`}>
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
              </div>
              <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'} font-mono ml-3`}>classes_today.log</span>
            </div>
            <span className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>{todaysClasses.length} sessions</span>
          </div>

          {/* Content */}
          <div className="p-4 space-y-3 font-mono text-sm">
            {todaysClasses.length > 0 ? (
              todaysClasses.map((cls, index) => {
                const isCurrent = activeClass?.class.id === cls.id && activeClass.status === 'current';
                
                return (
                  <div
                    key={cls.id}
                    className={`px-3 py-2 transition-colors ${
                      isCurrent 
                        ? isDark 
                          ? 'bg-[#00D9FF]/10 border-l-2 border-[#00D9FF]' 
                          : 'bg-blue-50 border-l-2 border-blue-600'
                        : isDark 
                          ? 'hover:bg-gray-800/30' 
                          : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`${isDark ? 'text-gray-600' : 'text-gray-400'} select-none`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span 
                            className="px-2 py-0.5 text-[10px] font-bold border"
                            style={{ 
                              color: getSubjectColor(cls.subject),
                              borderColor: getSubjectColor(cls.subject)
                            }}
                          >
                            {cls.subject}
                          </span>
                          <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{cls.type}</span>
                        </div>
                        <div className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>
                          {cls.startTime} - {cls.endTime} • {cls.room}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className={`${isDark ? 'text-gray-600' : 'text-gray-500'} py-8 text-center`}>
                <div>// No classes scheduled</div>
                <div className="text-xs mt-1">Free day</div>
              </div>
            )}
          </div>
        </div>

        {/* Today's Tasks */}
        <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-white border-gray-200'} border`}>
          {/* Header */}
          <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b px-4 py-2 flex items-center justify-between`}>
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
              </div>
              <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'} font-mono ml-3`}>tasks_pending.log</span>
            </div>
            <span className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>{todaysTasks.length} items</span>
          </div>

          {/* Content */}
          <div className="p-4 space-y-0.5 font-mono text-sm">
            {todaysTasks.length > 0 ? (
              todaysTasks.map((task, index) => (
                <button
                  key={task.id}
                  onClick={() => onToggleTask(task.id)}
                  className={`w-full text-left px-2 py-2 transition-colors group ${
                    isDark ? 'hover:bg-gray-800/30' : 'hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`${isDark ? 'text-gray-600' : 'text-gray-400'} select-none flex-shrink-0`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    
                    <Circle className={`w-4 h-4 ${isDark ? 'text-gray-600 group-hover:text-[#00D9FF]' : 'text-gray-400 group-hover:text-blue-600'} flex-shrink-0 mt-0.5 transition-colors`} />
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 flex-wrap mb-1">
                        <span 
                          className="px-2 py-0.5 text-[10px] font-bold border"
                          style={{ 
                            color: getSubjectColor(task.subject),
                            borderColor: getSubjectColor(task.subject)
                          }}
                        >
                          {task.subject}
                        </span>
                        <span className={isDark ? 'text-gray-300' : 'text-gray-900'}>{task.title}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>
                          due: <span className="text-[#F59E0B]">{task.deadline}</span>
                        </span>
                        <span className={isDark ? 'text-gray-600' : 'text-gray-500'}>
                          type: <span className={isDark ? 'text-gray-500' : 'text-gray-600'}>{task.type.toLowerCase()}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className={`${isDark ? 'text-gray-600' : 'text-gray-500'} py-8 text-center`}>
                <div>// No pending tasks</div>
                <div className="text-xs mt-1">All clear</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}