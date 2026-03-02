"use client";

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
    title: string;
    value: string;
    change?: string;
    trend?: 'up' | 'down';
    icon: LucideIcon;
    iconBg?: string;
    iconColor?: string;
    statusLabel?: string;
    statusColor?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
    title,
    value,
    change,
    trend,
    icon: Icon,
    iconBg = 'rgba(59, 130, 246, 0.1)',
    iconColor = '#3b82f6',
    statusLabel,
    statusColor = 'var(--muted)'
}) => {
    return (
        <div className="metric-card">
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        backgroundColor: iconBg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: iconColor
                    }}>
                        <Icon size={18} />
                    </div>
                    {statusLabel && (
                        <span style={{ fontSize: '10px', color: statusColor, fontWeight: '700', textTransform: 'uppercase' }}>
                            {statusLabel}
                        </span>
                    )}
                </div>
                <div className="metric-title">{title}</div>
                <div className="metric-value">{value}</div>
                {change && (
                    <div className={`metric-change ${trend === 'up' ? 'positive' : 'negative'}`} style={{ marginTop: '4px' }}>
                        {trend === 'up' ? '+' : ''}{change} <span style={{ color: 'var(--muted)', fontWeight: '400' }}>from yesterday</span>
                    </div>
                )}
            </div>

            {/* Small chart placeholder if needed */}
        </div>
    );
};
