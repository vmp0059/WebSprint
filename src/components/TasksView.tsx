import { useState } from 'react';
import { Task, Subject, Theme } from '../App';
import { Plus, Circle, CheckCircle, ChevronRight } from 'lucide-react';
import { AddTaskModal } from './AddTaskModal';
// import TaskOrbit from "../components/TaskOrbit";

type TasksViewProps = {
  tasks: Task[];
  subjects: Subject[];
  onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  onToggleTask: (taskId: string) => void;
  theme: Theme;
};

export function TasksView({ tasks, subjects, onAddTask, onToggleTask, theme }: TasksViewProps) {
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState<'all' | 'Assignment' | 'Lab' | 'Exam'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTasks = activeTab === 'all'
    ? tasks
    : tasks.filter(task => task.type === activeTab);

  // 🌞 Tasks for Orbit (only pending)
  const orbitTasks = tasks
    .filter(task => task.status !== 'completed')
    .slice(0, 6)
    .map(task => task.title);

  const getSubjectColor = (code: string) => {
    return subjects.find(s => s.code === code)?.color || '#6B7280';
  };

  const formatTimestamp = (isoString: string) => {
    const date = new Date(isoString);
    return date.toISOString().replace('T', ' ').split('.')[0];
  };

  const getTypeColor = (type: Task['type']) => {
    switch (type) {
      case 'Assignment':
        return '#00D9FF';
      case 'Lab':
        return '#7C3AED';
      case 'Exam':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  return (
    <div className="p-6 max-w-[1400px]">

      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <div className={`flex items-center gap-2 text-xs font-mono ${isDark ? 'text-gray-500' : 'text-gray-600'} mb-2`}>
            <ChevronRight className="w-3 h-3" />
            <span>TASK_MANAGEMENT</span>
          </div>
          <h1 className={`text-2xl font-mono ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>
            Task Registry
          </h1>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className={`flex items-center gap-2 px-4 py-2 ${
            isDark ? 'bg-[#00D9FF] text-[#0D1117]' : 'bg-blue-600 text-white'
          } font-mono text-sm transition-colors`}
        >
          <Plus className="w-4 h-4" />
          <span>NEW_TASK</span>
        </button>
      </div>

      {/* 🌞 DAILY FOCUS ORBIT */}
      {orbitTasks.length > 0 && (
        <div className="mb-10">
          <h2
            className={`mb-4 font-mono text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            DAILY_FOCUS_SYSTEM
          </h2>

          {/* <TaskOrbit tasks={orbitTasks} /> */}
        </div>
      )}

      {/* Tabs */}
      <div className={`flex gap-2 mb-6 border-b overflow-x-auto ${
        isDark ? 'border-gray-800' : 'border-gray-200'
      }`}>
        {(['all', 'Assignment', 'Lab', 'Exam'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-mono text-sm border-b-2 transition-colors ${
              activeTab === tab
                ? isDark
                  ? 'border-[#00D9FF] text-[#00D9FF]'
                  : 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500'
            }`}
          >
            {tab === 'all' ? 'ALL' : tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Task Log */}
      <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-white border-gray-200'} border font-mono text-sm`}>
        <div className={`${isDark ? 'bg-[#161B22] border-gray-800 text-gray-500' : 'bg-gray-50 border-gray-200 text-gray-600'} border-b px-4 py-2 text-xs`}>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-1">ID</div>
            <div className="col-span-2">SUBJECT</div>
            <div className="col-span-4">TASK</div>
            <div className="col-span-2">TYPE</div>
            <div className="col-span-2">DEADLINE</div>
            <div className="col-span-1">STATUS</div>
          </div>
        </div>

        <div className={isDark ? 'divide-gray-800 divide-y' : 'divide-gray-200 divide-y'}>
          {filteredTasks.map((task, index) => (
            <button
              key={task.id}
              onClick={() => onToggleTask(task.id)}
              className="w-full text-left px-4 py-3 hover:bg-gray-800/30 transition-colors"
            >
              <div className="grid grid-cols-12 gap-4 items-start">
                <div className="col-span-1 flex items-center gap-2 text-xs">
                  {task.status === 'completed'
                    ? <CheckCircle className="w-3 h-3 text-[#10B981]" />
                    : <Circle className="w-3 h-3 text-gray-400" />}
                  {String(index + 1).padStart(3, '0')}
                </div>

                <div className="col-span-2">
                  <span
                    className="text-xs px-2 py-0.5 border"
                    style={{ color: getSubjectColor(task.subject), borderColor: getSubjectColor(task.subject) }}
                  >
                    {task.subject}
                  </span>
                </div>

                <div className={`col-span-4 ${task.status === 'completed' ? 'line-through text-gray-500' : ''}`}>
                  {task.title}
                </div>

                <div className="col-span-2 text-xs" style={{ color: getTypeColor(task.type) }}>
                  {task.type}
                </div>

                <div className="col-span-2 text-xs text-[#F59E0B]">
                  {task.deadline}
                </div>

                <div className="col-span-1 text-xs">
                  {task.status === 'completed' ? '✓' : '○'}
                </div>
              </div>

              <div className="mt-2 ml-8 text-[10px] text-gray-500">
                created: {formatTimestamp(task.createdAt)}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Add Task Modal */}
      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddTask={(task) => {
          onAddTask(task);
          setIsModalOpen(false);
        }}
        subjects={subjects}
        theme={theme}
      />
    </div>
  );
}
