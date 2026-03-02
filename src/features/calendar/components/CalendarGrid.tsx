"use client";

import React from 'react';
import { Mail, Instagram, Megaphone, Smartphone, Video } from 'lucide-react';

const events = [
    { day: 1, title: 'Fall Newsletter', type: 'published', icon: Mail },
    { day: 4, title: 'Launch Post', type: 'scheduled', icon: Instagram },
    { day: 4, title: 'Brand Bot', type: 'processing', icon: Megaphone },
    { day: 7, title: 'Paid Ads', type: 'scheduled', icon: Smartphone },
    { day: 8, title: 'AI Content', type: 'scheduled', icon: Smartphone, active: true },
    { day: 12, title: 'Email Blast', type: 'published', icon: Mail },
    { day: 12, title: 'YT Shorts', type: 'scheduled', icon: Video },
    { day: 12, title: '+2 MORE', type: 'draft', isMore: true },
];

export const CalendarGrid = () => {
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

    // Create a 5x7 grid (35 days)
    // Let's start from 28 (prev month) to match the PNG
    const gridDays = [
        { num: 28, prev: true }, { num: 29, prev: true }, { num: 30, prev: true },
        { num: 1 }, { num: 2 }, { num: 3 }, { num: 4 },
        { num: 5 }, { num: 6 }, { num: 7 }, { num: 8, active: true }, { num: 9 }, { num: 10 }, { num: 11 },
        { num: 12 }, { num: 13 }, { num: 14 }, { num: 15 }, { num: 16 }, { num: 17 }, { num: 18 },
        { num: 19 }, { num: 20 }, { num: 21 }, { num: 22 }, { num: 23 }, { num: 24 }, { num: 25 },
        { num: 26 }, { num: 27 }, { num: 28 }, { num: 29 }, { num: 30 }, { num: 31 }, { num: 1, next: true }
    ];

    const getEventsForDay = (dayNum: number, isCurrentMonth: boolean) => {
        if (!isCurrentMonth) return [];
        return events.filter(e => e.day === dayNum);
    };

    return (
        <div>
            <div className="calendar-grid">
                {days.map(day => (
                    <div key={day} className="calendar-header-cell">{day}</div>
                ))}

                {gridDays.map((date, idx) => {
                    const isCurrentMonth = !date.prev && !date.next;
                    const dayEvents = getEventsForDay(date.num, isCurrentMonth);

                    return (
                        <div
                            key={idx}
                            className={`calendar-day-cell ${date.active ? 'active' : ''}`}
                            style={{ opacity: isCurrentMonth ? 1 : 0.3 }}
                        >
                            <div className="calendar-day-number">{date.num}</div>
                            {dayEvents.map((event, eIdx) => (
                                <div key={eIdx} className={`calendar-event ${event.type}`}>
                                    {event.icon && <event.icon size={12} />}
                                    <span>{event.title}</span>
                                </div>
                            ))}
                        </div>
                    );
                })}
            </div>

            {/* Status Key */}
            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '32px', padding: '16px 24px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
                <div style={{ fontSize: '10px', fontWeight: '700', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Status Key</div>

                <div style={{ display: 'flex', gap: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', fontWeight: '700' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }}></div>
                        PUBLISHED
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', fontWeight: '700' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3b82f6' }}></div>
                        SCHEDULED
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', fontWeight: '700' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f59e0b' }}></div>
                        AI PROCESSING
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', fontWeight: '700' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--muted)' }}></div>
                        DRAFT
                    </div>
                </div>
            </div>
        </div>
    );
};
