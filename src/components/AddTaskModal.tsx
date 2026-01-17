import { useState } from 'react';
import { Task, Subject, Theme } from '../App';
import { X, Terminal } from 'lucide-react';

type AddTaskModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  subjects: Subject[];
  theme: Theme;
};

export function AddTaskModal({ isOpen, onClose, onAddTask, subjects, theme }: AddTaskModalProps) {
  const isDark = theme === 'dark';
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [type, setType] = useState<Task['type']>('Assignment');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !subject || !deadline) {
      return;
    }

    onAddTask({
      title,
      subject,
      type,
      deadline,
      status: 'pending',
    });

    // Reset form
    setTitle('');
    setSubject('');
    setType('Assignment');
    setDeadline('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className={`${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border max-w-2xl w-full`}>
        {/* Terminal header */}
        <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b px-4 py-3 flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <Terminal className={`w-4 h-4 ${isDark ? 'text-[#00D9FF]' : 'text-blue-600'}`} />
            <span className={`font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-900'}`}>create_task.sh</span>
          </div>
          <button
            onClick={onClose}
            className={`${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'} transition-colors`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <div className="font-mono text-xs text-gray-500 mb-4">
              <span className="text-[#00D9FF]">$</span> eng-track create --task
            </div>
          </div>

          <div className="space-y-5 font-mono text-sm">
            {/* Task Name */}
            <div>
              <label className="block text-gray-500 mb-2 text-xs">
                --title <span className="text-[#EF4444]">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#0D1117] border border-gray-800 px-4 py-2 text-gray-300 focus:border-[#00D9FF] focus:outline-none transition-colors"
                placeholder="Binary Tree Implementation"
                required
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-gray-500 mb-2 text-xs">
                --subject <span className="text-[#EF4444]">*</span>
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#0D1117] border border-gray-800 px-4 py-2 text-gray-300 focus:border-[#00D9FF] focus:outline-none transition-colors"
                required
              >
                <option value="">Select subject</option>
                {subjects.map(subj => (
                  <option key={subj.id} value={subj.code}>
                    {subj.code} - {subj.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Type */}
            <div>
              <label className="block text-gray-500 mb-2 text-xs">
                --type <span className="text-[#EF4444]">*</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Assignment', 'Lab', 'Exam'] as const).map(taskType => (
                  <button
                    key={taskType}
                    type="button"
                    onClick={() => setType(taskType)}
                    className={`px-4 py-2 border transition-colors ${
                      type === taskType
                        ? 'bg-[#00D9FF]/10 border-[#00D9FF] text-[#00D9FF]'
                        : 'border-gray-800 text-gray-500 hover:border-gray-700'
                    }`}
                  >
                    {taskType}
                  </button>
                ))}
              </div>
            </div>

            {/* Deadline */}
            <div>
              <label className="block text-gray-500 mb-2 text-xs">
                --deadline <span className="text-[#EF4444]">*</span>
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full bg-[#0D1117] border border-gray-800 px-4 py-2 text-gray-300 focus:border-[#00D9FF] focus:outline-none transition-colors"
                required
              />
            </div>
          </div>

          {/* Command Preview */}
          <div className="mt-6 p-3 bg-[#0D1117] border border-gray-800 text-xs font-mono">
            <div className="text-gray-600">Preview:</div>
            <div className="text-gray-500 mt-1">
              <span className="text-[#00D9FF]">$</span> task.create(
              <span className="text-gray-400">title=</span>
              <span className="text-[#10B981]">"{title || '...'}"</span>
              <span className="text-gray-400">, subject=</span>
              <span className="text-[#10B981]">"{subject || '...'}"</span>
              <span className="text-gray-400">, type=</span>
              <span className="text-[#10B981]">"{type}"</span>
              <span className="text-gray-400">, deadline=</span>
              <span className="text-[#10B981]">"{deadline || '...'}"</span>)
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-800 text-gray-400 hover:bg-gray-800/50 transition-colors font-mono text-sm"
            >
              CANCEL
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-[#00D9FF] text-[#0D1117] hover:bg-[#00C4EA] transition-colors font-mono text-sm font-bold"
            >
              EXECUTE
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}