import React from 'react';

const CalendarMonth = ({ monthName, year, instructionalDays }) => {
    // Logic to generate calendar grid
    // We need to know where the month starts (day of week) and how many days.
    // instructionalDays is an array of Integers [1, 2, 5, ...] (actually raw JSON has them)

    // Note: monthName is string "DECEMBER", year is 2025.
    const monthsMap = {
        "JANUARY": 0, "FEBRUARY": 1, "MARCH": 2, "APRIL": 3, "MAY": 4, "JUNE": 5,
        "JULY": 6, "AUGUST": 7, "SEPTEMBER": 8, "OCTOBER": 9, "NOVEMBER": 10, "DECEMBER": 11
    };

    const monthIndex = monthsMap[monthName.toUpperCase()];
    const date = new Date(year, monthIndex, 1);
    const startDay = date.getDay(); // 0 = Sunday, 1 = Monday, ...
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    const days = [];

    // Padding for start of month
    for (let i = 0; i < startDay; i++) {
        days.push(null);
    }

    // Days
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(i);
    }

    return (
        <div className="bg-card-bg rounded-3xl p-6 w-full max-w-sm mx-auto shadow-flat border border-white/5">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white tracking-wide">{monthName} <span className="text-slate-dim text-lg font-medium">{year}</span></h3>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-medium text-slate-dim uppercase tracking-wider">
                <div>S</div>
                <div>M</div>
                <div>T</div>
                <div>W</div>
                <div>T</div>
                <div>F</div>
                <div>S</div>
            </div>

            <div className="grid grid-cols-7 gap-3 justify-items-center">
                {days.map((day, idx) => {
                    if (!day) return <div key={`pad-${idx}`} className="w-8 h-8"></div>;

                    const isInstructional = instructionalDays.includes(day);

                    return (
                        <div
                            key={day}
                            className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-medium transition-all ${isInstructional
                                    ? 'bg-accent-salmon text-white shadow-sm'
                                    : 'bg-card-bg text-slate-dim border border-slate-dim/20'
                                }`}
                        >
                            {isInstructional ? day : ''} {/* Only show number or indicator? User: "show instusctinal dauys only" usually means hide others or highlight specific ones. Let's hide non-instructional days numbers to keep it clean like the reference, or maybe just dimmed dots? Reference shows dots. */}

                            {!isInstructional && (
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-dim/30"></span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CalendarMonth;
