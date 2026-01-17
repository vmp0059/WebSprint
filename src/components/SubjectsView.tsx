import { Subject, Task } from '../App';
import { ChevronRight, Activity } from 'lucide-react';

type SubjectsViewProps = {
  subjects: Subject[];
  tasks: Task[];
};

export function SubjectsView({ subjects, tasks }: SubjectsViewProps) {
  return (
    <div className="p-6 max-w-[1400px]">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-2">
          <ChevronRight className="w-3 h-3" />
          <span>SUBJECT_REGISTRY</span>
        </div>
        <h1 className="text-2xl font-mono text-gray-200">Active Subjects</h1>
      </div>

      {/* Subject Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subjects.map(subject => {
          const subjectTasks = tasks.filter(t => t.subject === subject.code);
          const pendingTasks = subjectTasks.filter(t => t.status === 'pending').length;
          const completedTasks = subjectTasks.filter(t => t.status === 'completed').length;
          const completionRate = subjectTasks.length > 0 
            ? Math.round((completedTasks / subjectTasks.length) * 100) 
            : 0;

          return (
            <div
              key={subject.id}
              className="bg-[#161B22] border border-gray-800 p-5 hover:border-gray-700 transition-colors"
            >
              {/* Subject Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div 
                    className="text-lg font-mono font-bold mb-1"
                    style={{ color: subject.color }}
                  >
                    {subject.code}
                  </div>
                  <div className="text-sm text-gray-400">{subject.name}</div>
                </div>
                <Activity className="w-5 h-5 text-gray-600" />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <div className="text-xs text-gray-600 font-mono mb-1">TOTAL</div>
                  <div className="text-xl font-mono text-gray-300">{subjectTasks.length}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 font-mono mb-1">PENDING</div>
                  <div className="text-xl font-mono text-[#F59E0B]">{pendingTasks}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 font-mono mb-1">DONE</div>
                  <div className="text-xl font-mono text-[#10B981]">{completedTasks}</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-gray-600">completion_rate</span>
                  <span className="text-gray-400">{completionRate}%</span>
                </div>
                <div className="h-2 bg-[#0D1117] border border-gray-800">
                  <div
                    className="h-full transition-all duration-300"
                    style={{ 
                      width: `${completionRate}%`,
                      backgroundColor: subject.color 
                    }}
                  ></div>
                </div>
              </div>

              {/* Task Breakdown */}
              <div className="mt-4 pt-4 border-t border-gray-800">
                <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                  <div>
                    <div className="text-gray-600">assignments</div>
                    <div className="text-gray-400">{subjectTasks.filter(t => t.type === 'Assignment').length}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">labs</div>
                    <div className="text-gray-400">{subjectTasks.filter(t => t.type === 'Lab').length}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">exams</div>
                    <div className="text-gray-400">{subjectTasks.filter(t => t.type === 'Exam').length}</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
