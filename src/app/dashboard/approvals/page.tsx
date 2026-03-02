"use client";

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ApprovalTable } from '@/features/approvals/components/ApprovalTable';
import { MetricCard } from '@/features/dashboard/components/MetricCard';
import { Clock, ThumbsDown, Target } from 'lucide-react';

export default function ApprovalsPage() {
    return (
        <DashboardLayout title="Approval Center">
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Approval Center</h1>
                <p style={{ color: 'var(--muted-foreground)', fontSize: '14px' }}>Review, edit, and approve AI generated marketing assets across all active channels.</p>
            </div>

            <ApprovalTable />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginTop: '32px' }}>
                <MetricCard
                    title="WAIT TIME"
                    value="2.4 hrs"
                    change="12%"
                    trend="up"
                    icon={Clock}
                    iconColor="#3b82f6"
                    iconBg="rgba(59, 130, 246, 0.1)"
                />
                <MetricCard
                    title="REJECTION RATE"
                    value="4.8%"
                    icon={ThumbsDown}
                    statusLabel="Within healthy range"
                    statusColor="#ef4444"
                    iconColor="#ef4444"
                    iconBg="rgba(239, 68, 68, 0.1)"
                />
                <MetricCard
                    title="AI ACCURACY"
                    value="94.2%"
                    icon={Target}
                    statusLabel="ENTERPRISE MODEL V2.1"
                    statusColor="#10b981"
                    iconColor="#10b981"
                    iconBg="rgba(16, 185, 129, 0.1)"
                />
            </div>
        </DashboardLayout>
    );
}
