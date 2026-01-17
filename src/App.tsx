import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './components/Dashboard';
import { TimetableView } from './components/TimetableView';
import { TasksView } from './components/TasksView';
import { CodingView } from './components/CodingView';
import { RightPanel } from './components/RightPanel';
import { MobileNav } from './components/MobileNav';
import { ProfileView } from './components/ProfileView';
import AmbientBackground from './components/AmbientBackground';

export type Task = {
  id: string;
  title: string;
  subject: string;
  type: 'Assignment' | 'Lab' | 'Exam';
  deadline: string;
  status: 'pending' | 'completed';
  createdAt: string;
};

export type Subject = {
  id: string;
  name: string;
  code: string;
  color: string;
};

export type ClassSession = {
  id: string;
  subject: string;
  type: 'Lecture' | 'Lab' | 'Tutorial';
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri';
  startTime: string;
  endTime: string;
  room: string;
};

export type CodingActivity = {
  github: {
    todayCommits: number;
    streak: number;
    lastCommit: string;
  };
  leetcode: {
    solvedToday: boolean;
    streak: number;
    totalSolved: number;
  };
  linkedin: {
    lastActivity: string;
    postsThisWeek: number;
  };
};

export type Theme = 'dark' | 'light';

export default function App() {
  const [currentView, setCurrentView] = useState<
    'dashboard' | 'timetable' | 'tasks' | 'coding' | 'profile'
  >('dashboard');

  const [focusMode, setFocusMode] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');

  const [subjects] = useState<Subject[]>([
    { id: '1', name: 'Data Structures & Algorithms', code: 'DSA', color: '#00D9FF' },
    { id: '2', name: 'Operating Systems', code: 'OS', color: '#7C3AED' },
    { id: '3', name: 'Database Management Systems', code: 'DBMS', color: '#10B981' },
    { id: '4', name: 'Computer Networks', code: 'CN', color: '#F59E0B' },
    { id: '5', name: 'Software Engineering', code: 'SE', color: '#EC4899' },
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Implement AVL Tree with rotation functions',
      subject: 'DSA',
      type: 'Assignment',
      deadline: '2026-01-20',
      status: 'pending',
      createdAt: '2026-01-15T10:30:00',
    },
    {
      id: '2',
      title: 'Process Scheduling Lab Report',
      subject: 'OS',
      type: 'Lab',
      deadline: '2026-01-18',
      status: 'pending',
      createdAt: '2026-01-16T14:20:00',
    },
    {
      id: '3',
      title: 'SQL Query Optimization Assignment',
      subject: 'DBMS',
      type: 'Assignment',
      deadline: '2026-01-25',
      status: 'pending',
      createdAt: '2026-01-14T09:15:00',
    },
    {
      id: '4',
      title: 'Mid-term Examination',
      subject: 'CN',
      type: 'Exam',
      deadline: '2026-01-28',
      status: 'pending',
      createdAt: '2026-01-10T08:00:00',
    },
    {
      id: '5',
      title: 'Sorting Algorithm Analysis',
      subject: 'DSA',
      type: 'Assignment',
      deadline: '2026-01-15',
      status: 'completed',
      createdAt: '2026-01-08T11:45:00',
    },
  ]);

  const [timetable] = useState<ClassSession[]>([
    { id: '1', subject: 'DSA', type: 'Lecture', day: 'Mon', startTime: '09:00', endTime: '10:00', room: 'A-301' },
    { id: '2', subject: 'OS', type: 'Lecture', day: 'Mon', startTime: '10:15', endTime: '11:15', room: 'B-102' },
    { id: '3', subject: 'DBMS', type: 'Lab', day: 'Mon', startTime: '14:00', endTime: '16:00', room: 'Lab-3' },
    { id: '4', subject: 'CN', type: 'Lecture', day: 'Tue', startTime: '09:00', endTime: '10:00', room: 'A-205' },
    { id: '5', subject: 'SE', type: 'Lecture', day: 'Tue', startTime: '11:30', endTime: '12:30', room: 'C-401' },
    { id: '6', subject: 'DSA', type: 'Lab', day: 'Tue', startTime: '14:00', endTime: '16:00', room: 'Lab-1' },
    { id: '7', subject: 'OS', type: 'Tutorial', day: 'Wed', startTime: '10:15', endTime: '11:15', room: 'B-102' },
    { id: '8', subject: 'DBMS', type: 'Lecture', day: 'Wed', startTime: '13:00', endTime: '14:00', room: 'A-301' },
    { id: '9', subject: 'CN', type: 'Lab', day: 'Thu', startTime: '09:00', endTime: '11:00', room: 'Lab-2' },
    { id: '10', subject: 'SE', type: 'Tutorial', day: 'Thu', startTime: '14:00', endTime: '15:00', room: 'C-401' },
    { id: '11', subject: 'DSA', type: 'Lecture', day: 'Fri', startTime: '09:00', endTime: '10:00', room: 'A-301' },
    { id: '12', subject: 'DBMS', type: 'Lecture', day: 'Fri', startTime: '11:30', endTime: '12:30', room: 'B-205' },
  ]);

  const [codingActivity] = useState<CodingActivity>({
    github: { todayCommits: 3, streak: 12, lastCommit: '2026-01-17T15:30:00' },
    leetcode: { solvedToday: true, streak: 8, totalSolved: 247 },
    linkedin: { lastActivity: '2026-01-16T09:00:00', postsThisWeek: 2 },
  });

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    setTasks([
      { ...task, id: Date.now().toString(), createdAt: new Date().toISOString() },
      ...tasks,
    ]);
  };

  const toggleTaskStatus = (taskId: string) => {
    setTasks(tasks.map(t =>
      t.id === taskId
        ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' }
        : t
    ));
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      {/* 🌌 Ambient animated background */}
      <AmbientBackground />

      {/* 🧱 App content layer */}
      <div
        className={`h-screen ${
          theme === 'dark'
            ? 'bg-transparent text-gray-300'
            : 'bg-transparent text-gray-900'
        } overflow-hidden flex flex-col relative z-10`}
      >
        <TopBar
          currentView={currentView}
          systemStatus={{ status: 'on_track', color: '#10B981' }}
          focusMode={focusMode}
          onToggleFocus={() => setFocusMode(!focusMode)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <div className="flex-1 flex overflow-hidden">
          <Sidebar currentView={currentView} onNavigate={setCurrentView} theme={theme} />

          <div className="flex-1 flex overflow-hidden">
            <main className="flex-1 overflow-y-auto">
              {currentView === 'dashboard' && (
                <Dashboard
                  tasks={tasks}
                  subjects={subjects}
                  timetable={timetable}
                  onToggleTask={toggleTaskStatus}
                  theme={theme}
                />
              )}
              {currentView === 'timetable' && (
                <TimetableView timetable={timetable} subjects={subjects} theme={theme} />
              )}
              {currentView === 'tasks' && (
                <TasksView
                  tasks={tasks}
                  subjects={subjects}
                  onAddTask={addTask}
                  onToggleTask={toggleTaskStatus}
                  theme={theme}
                />
              )}
              {currentView === 'coding' && (
                <CodingView codingActivity={codingActivity} theme={theme} />
              )}
              {currentView === 'profile' && (
                <ProfileView
                  theme={theme}
                  tasks={tasks}
                  subjects={subjects}
                  codingActivity={codingActivity}
                />
              )}
            </main>

            {!focusMode && (
              <RightPanel
                codingActivity={codingActivity}
                tasks={tasks}
                subjects={subjects}
                theme={theme}
              />
            )}
          </div>
        </div>

        <MobileNav currentView={currentView} onNavigate={setCurrentView} theme={theme} />
      </div>
    </>
  );
}
