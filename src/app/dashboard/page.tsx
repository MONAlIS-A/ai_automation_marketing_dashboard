"use client";

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { MetricCard } from '@/features/dashboard/components/MetricCard';
import { UpcomingCampaigns } from '@/features/dashboard/components/UpcomingCampaigns';
import { RecentActivity } from '@/features/dashboard/components/RecentActivity';
import { QuickActions } from '@/features/dashboard/components/QuickActions';
import { Rocket, ClipboardList, Play, AlertCircle } from 'lucide-react';

export default function DashboardPage() {
    return (
        <DashboardLayout title="Main Dashboard">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
                <MetricCard
                    title="Active Campaigns"
                    value="12"
                    change="12%"
                    trend="up"
                    icon={Rocket}
                    statusLabel="~12%"
                    statusColor="#10b981"
                />
                <MetricCard
                    title="Tasks Waiting Approval"
                    value="5"
                    icon={ClipboardList}
                    statusLabel="Action Required"
                    statusColor="#f97316"
                    iconBg="rgba(249, 115, 22, 0.1)"
                    iconColor="#f97316"
                />
                <MetricCard
                    title="Running Campaigns"
                    value="8"
                    icon={Play}
                    statusLabel="Active Now"
                    statusColor="#3b82f6"
                />
                <MetricCard
                    title="Alerts"
                    value="2"
                    icon={AlertCircle}
                    statusLabel="Alert"
                    statusColor="#ef4444"
                    iconBg="rgba(239, 68, 68, 0.1)"
                    iconColor="#ef4444"
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <UpcomingCampaigns />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <RecentActivity />
                    <QuickActions />
                </div>
            </div>
        </DashboardLayout>
    );
}
