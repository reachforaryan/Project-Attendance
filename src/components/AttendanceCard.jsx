import React from 'react';

const AttendanceCard = ({
    totalDays,
    daysAttended,
    onIncrease,
    onDecrease
}) => {
    const percentage = totalDays > 0 ? (daysAttended / totalDays) * 100 : 0;
    const isSafe = percentage >= 75;

    // Circle Logic
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="bg-card-bg rounded-3xl p-8 shadow-flat w-full max-w-sm mx-auto flex flex-col items-center border border-white/5 relative overflow-hidden">

            {/* Decorative accent blob */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/5 rounded-bl-[100px] pointer-events-none"></div>

            <h2 className="text-xl font-bold text-white mb-8 tracking-wide uppercase text-center w-full relative z-10">
                Attendance
            </h2>

            {/* Progress Circle */}
            <div className="relative w-48 h-48 mb-4 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                    {/* Track */}
                    <circle
                        cx="96"
                        cy="96"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-slate-dim/20"
                    />
                    {/* Progress */}
                    <circle
                        cx="96"
                        cy="96"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={Math.max(0, strokeDashoffset)}
                        className={`transition-all duration-1000 ease-out ${percentage >= 75 ? 'text-accent-salmon' : 'text-accent-orange'
                            }`}
                        strokeLinecap="round"
                    />
                </svg>

                {/* Play Button - Perfectly Centered */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <div className="w-20 h-20 bg-accent-salmon rounded-full flex items-center justify-center shadow-lg">
                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                    </div>
                </div>
            </div>

            {/* Percentage Text - Outside the circle */}
            <div className="text-center mb-10">
                <span className="text-4xl font-bold text-white tracking-widest">{percentage.toFixed(1)}%</span>
            </div>

            {/* Stats Row */}
            <div className="flex justify-between w-full px-4 mb-8">
                <div className="flex flex-col items-center">
                    <span className="text-slate-dim text-xs font-bold uppercase tracking-widest mb-1">Total</span>
                    <span className="text-2xl font-bold text-white">{totalDays}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-slate-dim text-xs font-bold uppercase tracking-widest mb-1">Attended</span>
                    <span className="text-2xl font-bold text-white">{daysAttended}</span>
                </div>
            </div>

            {/* Controls */}
            <div className="flex justify-between items-center w-full px-2">
                <button
                    onClick={onDecrease}
                    className="w-14 h-14 rounded-2xl bg-accent-orange text-white flex items-center justify-center text-2xl font-bold shadow-lg transform transition active:scale-95 hover:brightness-110"
                >
                    -
                </button>

                {/* Center decorator or status */}
                <div className={`flex items-center justify-center w-12 h-12 rounded-full ${isSafe ? 'bg-accent-blue' : 'bg-slate-dim'}`}>
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <div className="w-2 h-2 bg-white rounded-full ml-1"></div>
                    <div className="w-2 h-2 bg-white rounded-full ml-1"></div>
                </div>

                <button
                    onClick={onIncrease}
                    className="w-14 h-14 rounded-2xl bg-accent-blue text-white flex items-center justify-center text-2xl font-bold shadow-lg transform transition active:scale-95 hover:brightness-110"
                >
                    +
                </button>
            </div>

            {/* Status text below */}
            <div className="mt-8 text-center h-6">
                {!isSafe && <p className="text-accent-orange text-sm font-medium">Warning: Attendance Low</p>}
                {isSafe && <p className="text-slate-dim text-sm font-medium">You're doing great!</p>}
            </div>

        </div>
    );
};

export default AttendanceCard;
