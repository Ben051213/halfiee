import React, { useEffect } from 'react';

const WorkoutModal = ({ workout, onClose, onToggleComplete, isCompleted }) => {
    // Close on Escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!workout) return null;

    const { day, date, activity, type, structure, tips } = workout;

    // Determine header color based on type
    let headerColor = 'bg-gray-800';
    if (type === 'Easy') headerColor = 'bg-green-500';
    if (type === 'Long') headerColor = 'bg-blue-500';
    if (type === 'Tempo') headerColor = 'bg-orange-500';
    if (type === 'Speed' || type === 'Hills') headerColor = 'bg-red-500';
    if (type === 'Race') headerColor = 'bg-yellow-500';

    return (
        <div className="modal-overlay">
            {/* Backdrop */}
            <div
                className="modal-backdrop"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="modal-content animate-scale-in">
                {/* Header */}
                <div className={`modal-header ${headerColor}`}>
                    <div className="modal-date">{day} {date && `• ${date}`}</div>
                    <h2 className="modal-title">{activity}</h2>
                    <span className="modal-type-tag">
                        {type}
                    </span>

                    <button
                        onClick={onClose}
                        className="modal-close-btn"
                    >
                        <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Body */}
                <div className="modal-body">
                    {/* Structure */}
                    <div className="structure-list">
                        {structure?.warmup && (
                            <div className="structure-item">
                                <div className="icon-circle icon-blue">
                                    <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="structure-label">Warm Up</h4>
                                    <p className="structure-text">{structure.warmup}</p>
                                </div>
                            </div>
                        )}

                        {structure?.main && (
                            <div className="structure-item">
                                <div className="icon-circle icon-gray">
                                    <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="structure-label">Main Set</h4>
                                    <p className="structure-text font-medium">{structure.main}</p>
                                </div>
                            </div>
                        )}

                        {structure?.cooldown && (
                            <div className="structure-item">
                                <div className="icon-circle icon-green">
                                    <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="structure-label">Cool Down</h4>
                                    <p className="structure-text">{structure.cooldown}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Tips */}
                    {tips && (
                        <div className="tips-box">
                            <h4 className="tips-title">
                                <span className="emoji">💡</span> Coach's Tip
                            </h4>
                            <p className="tips-text">
                                {tips}
                            </p>
                        </div>
                    )}

                    {/* Action Button */}
                    <button
                        onClick={() => {
                            onToggleComplete();
                            onClose();
                        }}
                        className={`action-btn ${isCompleted ? 'btn-completed' : 'btn-complete'}`}
                    >
                        {isCompleted ? 'Mark as Incomplete' : 'Complete Workout'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WorkoutModal;
