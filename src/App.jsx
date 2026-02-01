import React, { useState, useEffect } from 'react';
import AttendanceCard from './components/AttendanceCard';
import CalendarMonth from './components/CalendarMonth';
import calendarData from './data/calendar_data.json';

function App() {
  const [totalInstructionalDays, setTotalInstructionalDays] = useState(0);
  const [daysAttended, setDaysAttended] = useState(0);

  useEffect(() => {
    const calculateTotalUntilNow = () => {
      const today = new Date();
      const monthsMap = {
        "JANUARY": 0, "FEBRUARY": 1, "MARCH": 2, "APRIL": 3, "MAY": 4, "JUNE": 5,
        "JULY": 6, "AUGUST": 7, "SEPTEMBER": 8, "OCTOBER": 9, "NOVEMBER": 10, "DECEMBER": 11
      };

      let total = 0;

      Object.keys(calendarData).forEach(monthKey => {
        const parts = monthKey.split(' ');
        if (parts.length < 2) return;

        const monthName = parts[0];
        const year = parseInt(parts[1], 10);
        const monthIndex = monthsMap[monthName];

        if (monthIndex === undefined || isNaN(year)) return;

        const daysInMonth = calendarData[monthKey].instructional;

        if (Array.isArray(daysInMonth)) {
          daysInMonth.forEach(day => {
            const dateMidnight = new Date(year, monthIndex, day);
            if (dateMidnight <= new Date()) {
              total++;
            }
          });
        }
      });

      setTotalInstructionalDays(total);
    };

    calculateTotalUntilNow();

    const saved = localStorage.getItem('daysAttended');
    if (saved) {
      setDaysAttended(parseInt(saved, 10));
    } else {
      setDaysAttended(0);
    }
  }, []);

  const updateAttendance = (newValue) => {
    if (newValue >= 0) {
      setDaysAttended(newValue);
      localStorage.setItem('daysAttended', newValue.toString());
    }
  };

  return (
    <div className="min-h-screen bg-app-bg text-white font-sans overflow-x-hidden selection:bg-accent-salmon selection:text-white">
      <div className="container mx-auto px-4 py-8 md:py-16">

        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-3xl font-bold tracking-tight mb-2">My <span className="text-accent-salmon">Attendance</span></h1>
          <p className="text-slate-dim">Academic Year 2025-2026</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12 items-start justify-center">

          {/* Left: Attendance Logic Card */}
          <div className="w-full lg:w-auto lg:sticky lg:top-8 flex-shrink-0">
            <AttendanceCard
              totalDays={totalInstructionalDays}
              daysAttended={daysAttended}
              onIncrease={() => updateAttendance(daysAttended + 1)}
              onDecrease={() => updateAttendance(daysAttended - 1)}
            />
          </div>

          {/* Right: Calendar Grid */}
          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
            {Object.keys(calendarData).map(monthKey => {
              const [monthName, yearStr] = monthKey.split(' ');
              const year = parseInt(yearStr, 10);

              return (
                <CalendarMonth
                  key={monthKey}
                  monthName={monthName}
                  year={year}
                  instructionalDays={calendarData[monthKey].instructional}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Decorative Blob */}
      <div className="fixed -top-32 -right-32 w-96 h-96 bg-accent-salmon/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="fixed -bottom-32 -left-32 w-96 h-96 bg-accent-blue/10 rounded-full blur-3xl pointer-events-none"></div>

    </div>
  );
}

export default App;
