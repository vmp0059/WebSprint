import { useState } from 'react';
import { Task, Subject } from '../App';
import { Plus, Circle, CheckCircle2 } from 'lucide-react';
import { AddTaskModal } from './AddTaskModal';

type TasksPageProps = {
  tasks: Task[];
  subjects: Subject[];
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onToggleTask: (taskId: string) => void;
};

export function TasksPage({ tasks, subjects, onAddTask, onToggleTask }: TasksPageProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'Assignment' | 'Lab' | 'Exam'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTasks = activeTab === 'all' 
    ? tasks 
    : tasks.filter(task => task.type === activeTab);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getTypeColor = (type: Task['type']) => {
    switch (type) {
      case 'Assignment':
        return 'bg-blue-100 text-blue-700';
      case 'Lab':
        return 'bg-purple-100 text-purple-700';
      case 'Exam':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Tasks & Assignments</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Add Task</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
            activeTab === 'all'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          All Tasks
        </button>
        <button
          onClick={() => setActiveTab('Assignment')}
          className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
            activeTab === 'Assignment'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          Assignments
        </button>
        <button
          onClick={() => setActiveTab('Lab')}
          className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
            activeTab === 'Lab'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          Labs
        </button>
        <button
          onClick={() => setActiveTab('Exam')}
          className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
            activeTab === 'Exam'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          Exams
        </button>
      </div>

      {/* Task Cards */}
      <div className="space-y-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <div
              key={task.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <button
                  onClick={() => onToggleTask(task.id)}
                  className="mt-1 flex-shrink-0"
                >
                  {task.status === 'Completed' ? (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400 hover:text-indigo-600 transition-colors" />
                  )}
                </button>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className={`font-semibold text-gray-900 ${
                      task.status === 'Completed' ? 'line-through text-gray-500' : ''
                    }`}>
                      {task.title}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getTypeColor(task.type)}`}>
                      {task.type}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <span className="font-medium text-indigo-600">{task.subject}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>Due: {formatDate(task.deadline)}</span>
                    </div>
                    <div>
                      <span className={`font-medium ${
                        task.status === 'Completed' ? 'text-green-600' : 'text-orange-600'
                      }`}>
                        {task.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <p className="text-gray-500">No tasks found in this category</p>
          </div>
        )}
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
      />
    </div>
  );
}
