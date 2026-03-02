"use client";

import React from 'react';
import { Bell } from 'lucide-react';

export const NotificationSection = () => {
    const notifications = [
        { id: 'email', title: 'Email Notifications', desc: 'Receive campaign summaries and billing alerts.', default: true },
        { id: 'desktop', title: 'In-app Desktop Alerts', desc: 'Real-time alerts while you use the platform.', default: true },
        { id: 'mobile', title: 'Mobile Push Notifications', desc: 'Get urgent alerts on your iOS/Android device.', default: false },
    ];

    return (
        <div className="settings-section">
            <h3 className="settings-label">
                <Bell size={20} className="text-blue-500" />
                Notifications
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
                {notifications.map((item) => (
                    <div key={item.id} className="checkbox-container">
                        <div>
                            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{item.title}</div>
                            <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{item.desc}</div>
                        </div>
                        <input type="checkbox" defaultChecked={item.default} className="custom-checkbox" />
                    </div>
                ))}
            </div>
        </div>
    );
};
