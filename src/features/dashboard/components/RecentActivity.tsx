"use client";

import React from 'react';

const activities = [
    { id: 1, text: 'LinkedIn Ad Copy generated', subtext: '2 minutes ago • Using GPT-4', color: '#3b82f6' },
    { id: 2, text: 'Task "Revise Email Subject" rejected', subtext: '15 minutes ago • By Marketing Lead', color: '#f97316' },
    { id: 3, text: 'Campaign "Q4 Flash Sale" successfully published', subtext: '1 hour ago • Multi-channel delivery', color: '#10b981' },
];

export const RecentActivity = () => {
    return (
        <div className="tableContainer" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '24px' }}>Recent Orchestration Activity</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {activities.map((activity) => (
                    <div key={activity.id} style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: activity.color, marginTop: '6px', flexShrink: 0 }} />
                        <div>
                            <div style={{ fontSize: '14px', fontWeight: '600' }}>{activity.text}</div>
                            <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>{activity.subtext}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
