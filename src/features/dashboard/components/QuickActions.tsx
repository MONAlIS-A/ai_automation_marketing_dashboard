"use client";

import { Plus, Beaker, FileSpreadsheet } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const QuickActions = () => {
    const router = useRouter();
    const actions = [
        { label: 'New Campaign', icon: Plus, href: '/dashboard/campaigns/create' },
        { label: 'AI Prompt Lab', icon: Beaker },
        { label: 'Batch Import', icon: FileSpreadsheet },
    ];

    const handleAction = (href?: string) => {
        if (href) router.push(href);
    };

    return (
        <div className="tableContainer" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px' }}>Quick Actions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {actions.map((action) => (
                    <button
                        key={action.label}
                        className="sidebar-item"
                        onClick={() => handleAction(action.href)}
                        style={{
                            width: '100%',
                            border: '1px solid var(--card-border)',
                            background: 'rgba(255,255,255,0.02)',
                            justifyContent: 'flex-start',
                            padding: '12px 16px'
                        }}
                    >
                        <action.icon size={18} />
                        <span>{action.label}</span>
                    </button>
                ))}
            </div>

            <div style={{ marginTop: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '10px', color: 'var(--muted)', fontWeight: '700' }}>WORKLOAD DISTRIBUTION</span>
                </div>
                <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '6px' }}>
                        <span>Content Gen</span>
                        <span style={{ color: 'var(--muted)' }}>84%</span>
                    </div>
                    <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: '84%', background: 'var(--accent)' }}></div>
                    </div>
                </div>
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '6px' }}>
                        <span>Approvals</span>
                        <span style={{ color: 'var(--muted)' }}>22%</span>
                    </div>
                    <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: '22%', background: '#f97316' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};
