"use client";

import React from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const CalendarHeader = ({ month, year }: { month: string, year: number }) => {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '700' }}>{month} {year}</h1>

                <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{
                        padding: '6px',
                        borderRadius: '6px',
                        border: '1px solid var(--card-border)',
                        background: 'transparent',
                        color: 'var(--muted)',
                        cursor: 'pointer'
                    }}>
                        <ChevronLeft size={16} />
                    </button>
                    <button style={{
                        padding: '6px 16px',
                        fontSize: '12px',
                        fontWeight: '600',
                        borderRadius: '6px',
                        border: '1px solid var(--card-border)',
                        background: 'transparent',
                        color: 'var(--muted)',
                        cursor: 'pointer'
                    }}>
                        Today
                    </button>
                    <button style={{
                        padding: '6px',
                        borderRadius: '6px',
                        border: '1px solid var(--card-border)',
                        background: 'transparent',
                        color: 'var(--muted)',
                        cursor: 'pointer'
                    }}>
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div className="calendar-view-picker">
                    <button className="calendar-view-btn active">Month</button>
                    <button className="calendar-view-btn">Week</button>
                    <button className="calendar-view-btn">Day</button>
                </div>

                <Button style={{ width: 'auto', padding: '10px 24px', display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'white', color: '#0b1120' }}>
                    <Plus size={18} />
                    Schedule Campaign
                </Button>
            </div>
        </div>
    );
};
