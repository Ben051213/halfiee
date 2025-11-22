import React from 'react';
import DayCard from './DayCard';

const WeekView = ({ week, completedDays, onToggleDay }) => {
    return (
        <div className="week-container">
            <div className="week-header">
                <div className="week-title-group">
                    <h2 className="week-dates">{week.dates}</h2>
                    <p className="week-phase">{week.phase}</p>
                </div>
                {week.goal && (
                    <div className="week-goal">
                        <span className="goal-label">Goal</span>
                        <p className="goal-text">{week.goal}</p>
                    </div>
                )}
            </div>

            <div className="days-grid">
                {week.days.map((day, index) => {
                    // Create a unique ID for each day based on week ID and day index
                    const dayId = `${week.id}-${index}`;
                    return (
                        <DayCard
                            key={dayId}
                            day={day}
                            isCompleted={completedDays[dayId]}
                            onToggle={() => onToggleDay(index, day)}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default WeekView;
