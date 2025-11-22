import React from 'react';

const DayCard = ({ day, isCompleted, onToggle }) => {
    const isRest = day.type === 'Rest';
    const isRace = day.type === 'Race';

    let typeClass = 'card-default';
    if (day.type === 'Easy') typeClass = 'card-easy';
    if (day.type === 'Long') typeClass = 'card-long';
    if (day.type === 'Tempo') typeClass = 'card-tempo';
    if (day.type === 'Speed' || day.type === 'Hills') typeClass = 'card-speed';
    if (day.type === 'Race') typeClass = 'card-race';

    return (
        <div
            className={`day-card ${typeClass} ${isCompleted ? 'completed' : ''}`}
            onClick={() => onToggle(day)} // Pass the whole day object or ID
        >
            <div className="card-header">
                <div>
                    <h3 className="day-name">{day.day}</h3>
                    {day.date && <span className="day-date">{day.date}</span>}
                </div>
                {!isRest && (
                    <div className={`checkbox ${isCompleted ? 'checked' : ''}`}>
                        {isCompleted && <span>✓</span>}
                    </div>
                )}
            </div>

            <div className="card-body">
                <p className={`activity-name ${isRace ? 'text-highlight' : ''}`}>
                    {day.activity}
                </p>
                {/* Show a snippet of the main set or tips if available */}
                <p className="activity-details">
                    {day.structure?.main || day.tips}
                </p>
            </div>

            <div className="card-footer">
                <span className={`tag ${isRest ? 'tag-rest' : 'tag-active'}`}>
                    {day.type}
                </span>
            </div>
        </div>
    );
};

export default DayCard;
