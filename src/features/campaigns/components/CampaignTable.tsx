"use client";

import React from 'react';
import {
    Search,
    MoreVertical,
    Linkedin,
    Instagram,
    Mail,
    Globe,
    Twitter,
    FileText,
    Filter
} from 'lucide-react';

const campaigns = [
    { id: '1', name: 'Summer Product Launch v2.4', channel: 'LinkedIn', icon: Linkedin, iconColor: '#0A66C2', status: 'RUNNING', date: 'Jun 12, 2024' },
    { id: '2', name: 'Instagram Refresh 2024', channel: 'Instagram', icon: Instagram, iconColor: '#E1306C', status: 'PAUSED', date: 'Jun 10, 2024' },
    { id: '3', name: 'Q2 Newsletter Sequence', channel: 'Email', icon: Mail, iconColor: '#3b82f6', status: 'COMPLETED', date: 'Jun 08, 2024' },
    { id: '4', name: 'Daily Blog AI Series', channel: 'Corporate Blog', icon: Globe, iconColor: '#10b981', status: 'COMPLETED', date: 'Jun 05, 2024' },
    { id: '5', name: 'X Engagement Bot', channel: 'Twitter', icon: Twitter, iconColor: '#1DA1F2', status: 'RUNNING', date: 'Jun 01, 2024' },
];

export const CampaignTable = () => {
    const [filter, setFilter] = React.useState('All');

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'RUNNING': return { color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' };
            case 'PAUSED': return { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' };
            case 'COMPLETED': return { color: '#10b981', bg: 'rgba(16, 185, 129, 0.1)' };
            case 'FAILED': return { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)' };
            default: return { color: 'var(--muted)', bg: 'rgba(255, 255, 255, 0.05)' };
        }
    };

    return (
        <div className="tableContainer">
            <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)' }}>
                <div className="search-bar" style={{ width: '300px' }}>
                    <Search size={16} color="var(--muted)" />
                    <input type="text" placeholder="Search campaigns by name, channel, or engine..." />
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                    {['All', 'Running', 'Paused', 'Failed'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                padding: '6px 12px',
                                borderRadius: '6px',
                                fontSize: '12px',
                                fontWeight: '600',
                                border: 'none',
                                backgroundColor: filter === f ? 'white' : 'transparent',
                                color: filter === f ? '#0b1120' : 'var(--muted)',
                                cursor: 'pointer'
                            }}
                        >
                            {f}
                        </button>
                    ))}
                    <div style={{ width: '1px', backgroundColor: 'var(--card-border)', margin: '0 8px' }} />
                    <button style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'none',
                        border: 'none',
                        color: 'var(--muted)',
                        fontSize: '12px',
                        cursor: 'pointer'
                    }}>
                        <Filter size={14} />
                        More Filters
                    </button>
                </div>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Campaign Name</th>
                        <th>Channel</th>
                        <th>Status</th>
                        <th>Start Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {campaigns.map((camp) => {
                        const status = getStatusStyle(camp.status);
                        return (
                            <tr key={camp.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '8px' }}>
                                            <FileText size={16} color="var(--accent)" />
                                        </div>
                                        <span style={{ fontWeight: '600' }}>{camp.name}</span>
                                    </div>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <camp.icon size={16} color={camp.iconColor} />
                                        <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>{camp.channel}</span>
                                    </div>
                                </td>
                                <td>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        backgroundColor: status.bg,
                                        color: status.color,
                                        padding: '4px 12px',
                                        borderRadius: '999px',
                                        width: 'fit-content',
                                        fontSize: '10px',
                                        fontWeight: '800'
                                    }}>
                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: status.color }} />
                                        {camp.status}
                                    </div>
                                </td>
                                <td style={{ color: 'var(--muted-foreground)' }}>{camp.date}</td>
                                <td>
                                    <MoreVertical size={16} color="var(--muted)" style={{ cursor: 'pointer' }} />
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--card-border)' }}>
                <div style={{ fontSize: '12px', color: 'var(--muted)' }}>Showing 1 to 5 of 42 campaigns</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <button style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}>&lt;</button>
                    {[1, 2, 3].map(n => (
                        <button key={n} style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '4px',
                            border: 'none',
                            fontSize: '12px',
                            backgroundColor: n === 1 ? 'var(--accent)' : 'transparent',
                            color: n === 1 ? 'white' : 'var(--muted)',
                            cursor: 'pointer'
                        }}>{n}</button>
                    ))}
                    <button style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}>&gt;</button>
                </div>
            </div>
        </div>
    );
};
