import { ClassSession, Subject, Theme } from '../App';
import { ChevronRight } from 'lucide-react';

type TimetableViewProps = {
  timetable: ClassSession[];
  subjects: Subject[];
  theme: Theme;
};

export function TimetableView({ timetable, subjects, theme }: TimetableViewProps) {
  const isDark = theme === 'dark';
  const days: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri')[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const getSubjectColor = (code: string) => {
    return subjects.find(s => s.code === code)?.color || '#6B7280';
  };

  const isCurrentSlot = (day: string, time: string) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    const now = new Date();
    const currentHour = now.getHours();
    const slotHour = parseInt(time.split(':')[0]);

    return day === today && currentHour === slotHour;
  };

  const getClassInSlot = (day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri', time: string) => {
    return timetable.find(cls => {
      if (cls.day !== day) return false;
      const slotTime = parseInt(time.split(':')[0]) * 60;
      const [startHour, startMin] = cls.startTime.split(':').map(Number);
      const [endHour, endMin] = cls.endTime.split(':').map(Number);
      const classStart = startHour * 60 + startMin;
      const classEnd = endHour * 60 + endMin;
      return slotTime >= classStart && slotTime < classEnd;
    });
  };

  const getClassSpan = (cls: ClassSession) => {
    const [startHour, startMin] = cls.startTime.split(':').map(Number);
    const [endHour, endMin] = cls.endTime.split(':').map(Number);
    const duration = (endHour * 60 + endMin) - (startHour * 60 + startMin);
    return Math.ceil(duration / 60);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className={`flex items-center gap-2 text-xs font-mono ${isDark ? 'text-gray-500' : 'text-gray-600'} mb-2`}>
          <ChevronRight className="w-3 h-3" />
          <span>WEEKLY_SCHEDULE</span>
        </div>
        <h1 className={`text-2xl font-mono ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>Timetable</h1>
      </div>

      {/* Timetable Grid */}
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className={`${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-white border-gray-200'} border`}>
            {/* Header Row */}
            <div className={`grid grid-cols-6 ${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-gray-50 border-gray-200'} border-b`}>
              <div className={`px-4 py-3 font-mono text-xs ${isDark ? 'text-gray-500 border-gray-800' : 'text-gray-600 border-gray-200'} border-r`}>
                TIME
              </div>
              {days.map(day => (
                <div 
                  key={day} 
                  className={`px-4 py-3 font-mono text-xs ${isDark ? 'text-gray-400 border-gray-800' : 'text-gray-700 border-gray-200'} text-center border-r last:border-r-0`}
                >
                  {day.toUpperCase()}
                </div>
              ))}
            </div>

            {/* Time Slots */}
            {timeSlots.map((time, timeIndex) => (
              <div key={time} className={`grid grid-cols-6 ${isDark ? 'border-gray-800' : 'border-gray-200'} border-b last:border-b-0`}>
                {/* Time Label */}
                <div className={`px-4 py-3 font-mono text-xs ${isDark ? 'text-gray-600 border-gray-800' : 'text-gray-500 border-gray-200'} border-r`}>
                  {time}
                </div>

                {/* Day Cells */}
                {days.map(day => {
                  const cls = getClassInSlot(day, time);
                  const isCurrent = isCurrentSlot(day, time);
                  
                  // Skip if this is a continuation of a previous class
                  if (cls) {
                    const [startHour] = cls.startTime.split(':').map(Number);
                    const currentHour = parseInt(time.split(':')[0]);
                    if (currentHour !== startHour) {
                      return null;
                    }
                  }

                  return (
                    <div 
                      key={day}
                      className={`${isDark ? 'border-gray-800' : 'border-gray-200'} border-r last:border-r-0 min-h-[60px] ${
                        isCurrent ? isDark ? 'bg-[#00D9FF]/5' : 'bg-blue-50' : ''
                      }`}
                      style={{
                        gridRow: cls ? `span ${getClassSpan(cls)}` : undefined
                      }}
                    >
                      {cls ? (
                        <div 
                          className="h-full p-2 border-l-2"
                          style={{ borderColor: getSubjectColor(cls.subject) }}
                        >
                          <div 
                            className="font-mono text-xs font-bold mb-1"
                            style={{ color: getSubjectColor(cls.subject) }}
                          >
                            {cls.subject}
                          </div>
                          <div className={`text-[10px] ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>
                            {cls.type}
                          </div>
                          <div className={`text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>
                            {cls.room}
                          </div>
                          <div className={`text-[10px] ${isDark ? 'text-gray-600' : 'text-gray-500'} mt-1`}>
                            {cls.startTime}-{cls.endTime}
                          </div>
                        </div>
                      ) : (
                        <div className={`h-full flex items-center justify-center ${isDark ? 'text-gray-800' : 'text-gray-200'}`}>
                          {isCurrent && (
                            <div className={`text-[10px] font-mono ${isDark ? 'text-gray-700' : 'text-gray-400'}`}>●</div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-4">
        {subjects.map(subject => (
          <div key={subject.id} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 border-2"
              style={{ borderColor: subject.color }}
            ></div>
            <span className={`text-xs font-mono ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
              {subject.code} - {subject.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}