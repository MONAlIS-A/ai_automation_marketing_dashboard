"use client";

import React from 'react';
import { Search, Bell } from 'lucide-react';

export const DashboardHeader = ({ title }: { title: string }) => {
    return (
        <header className="header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: '700' }}>{title}</h2>
                <div className="search-bar">
                    <Search size={18} color="var(--muted)" />
                    <input type="text" placeholder="Search data..." />
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ position: 'relative', cursor: 'pointer' }}>
                    <Bell size={20} color="var(--muted)" />
                    <div style={{
                        position: 'absolute',
                        top: '-2px',
                        right: '-2px',
                        width: '8px',
                        height: '8px',
                        backgroundColor: '#ef4444',
                        borderRadius: '50%',
                        border: '2px solid var(--background)'
                    }} />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderLeft: '1px solid var(--card-border)', paddingLeft: '24px' }}>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '14px', fontWeight: '600' }}>Alex Rivera</div>
                        <div style={{ fontSize: '11px', color: 'var(--muted)' }}>Admin</div>
                    </div>
                    <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: '#3b82f6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden'
                    }}>
                        <img src="https://ui-avatars.com/api/?name=Alex+Rivera&background=0D8ABC&color=fff" alt="User Avatar" />
                    </div>
                </div>
            </div>
        </header>
    );
};
