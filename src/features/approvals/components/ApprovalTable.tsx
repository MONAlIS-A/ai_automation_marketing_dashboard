"use client";

import React from 'react';
import {
    Search,
    MoreVertical,
    CheckCircle2,
    XCircle,
    Edit3,
    Mail,
    Linkedin,
    Instagram,
    Filter
} from 'lucide-react';

const approvals = [
    {
        id: '1',
        content: 'Up to 20% off our summer collection...',
        subtext: 'Visual ID: #IMG-442 | Generated 2h ago',
        campaign: 'Q3 Seasonal Sale',
        channel: 'Email',
        icon: Mail,
        iconColor: '#3b82f6',
        status: 'WAITING'
    },
    {
        id: '2',
        content: 'Top 5 AI trends for 2024 enterprise leaders...',
        subtext: 'Post ID: #LNK-881 | Generated 4h ago',
        campaign: 'Thought Leadership',
        channel: 'LinkedIn',
        icon: Linkedin,
        iconColor: '#0A66C2',
        status: 'WAITING'
    },
    {
        id: '3',
        content: 'Visual: Sunset at tropical beach...',
        subtext: 'Asset ID: #IG-229 | Generated 5h ago',
        campaign: 'Tropical Escape',
        channel: 'Instagram',
        icon: Instagram,
        iconColor: '#E1306C',
        status: 'WAITING'
    },
    {
        id: '4',
        content: 'Limited time offer on all cloud services...',
        subtext: 'Copy ID: #AD-001 | Generated 8h ago',
        campaign: 'Flash Sale Oct',
        channel: 'Email',
        icon: Mail,
        iconColor: '#3b82f6',
        status: 'WAITING'
    },
];

export const ApprovalTable = () => {
    return (
        <div className="tableContainer">
            <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {['All Channels', 'Email', 'LinkedIn', 'Instagram'].map((f, i) => (
                        <button
                            key={f}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '8px',
                                fontSize: '12px',
                                fontWeight: '600',
                                border: i === 0 ? 'none' : '1px solid var(--card-border)',
                                backgroundColor: i === 0 ? 'white' : 'transparent',
                                color: i === 0 ? '#0b1120' : 'var(--muted)',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            {i === 1 && <Mail size={14} />}
                            {i === 2 && <Linkedin size={14} />}
                            {i === 3 && <Instagram size={14} />}
                            {f}
                        </button>
                    ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Filter size={14} />
                        Advanced Filters
                    </button>
                    <span style={{ fontSize: '12px', color: 'var(--muted)' }}>12 PENDING ITEMS</span>
                </div>
            </div>

            <table>
                <thead>
                    <tr>
                        <th style={{ width: '40px' }}><input type="checkbox" /></th>
                        <th>CONTENT PREVIEW</th>
                        <th>CAMPAIGN NAME</th>
                        <th>CHANNEL</th>
                        <th>STATUS</th>
                        <th>ACTIONS</th>
                    </tr>
                </thead>
                <tbody>
                    {approvals.map((item) => (
                        <tr key={item.id}>
                            <td><input type="checkbox" /></td>
                            <td>
                                <div style={{ fontWeight: '600', marginBottom: '4px' }}>{item.content}</div>
                                <div style={{ fontSize: '11px', color: 'var(--muted)' }}>{item.subtext}</div>
                            </td>
                            <td style={{ color: 'var(--muted-foreground)' }}>{item.campaign}</td>
                            <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <item.icon size={16} color={item.iconColor} />
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>{item.channel}</span>
                                </div>
                            </td>
                            <td>
                                <div style={{
                                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                                    color: '#f59e0b',
                                    padding: '4px 12px',
                                    borderRadius: '999px',
                                    width: 'fit-content',
                                    fontSize: '10px',
                                    fontWeight: '800'
                                }}>
                                    {item.status}
                                </div>
                            </td>
                            <td>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button style={{ background: 'rgba(16, 185, 129, 0.1)', border: 'none', color: '#10b981', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                                        <CheckCircle2 size={18} />
                                    </button>
                                    <button style={{ background: 'rgba(239, 68, 68, 0.1)', border: 'none', color: '#ef4444', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                                        <XCircle size={18} />
                                    </button>
                                    <button style={{ background: 'rgba(255, 255, 255, 0.05)', border: 'none', color: 'var(--muted)', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                                        <Edit3 size={18} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--card-border)' }}>
                <div style={{ fontSize: '12px', color: 'var(--muted)' }}>Showing 1 to 4 of 12 items</div>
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
