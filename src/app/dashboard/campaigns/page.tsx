"use client";

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { CampaignTable } from '@/features/campaigns/components/CampaignTable';
import { MetricCard } from '@/features/dashboard/components/MetricCard';
import { Activity, Zap, CheckCircle, PauseCircle, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

export default function CampaignsPage() {
    const router = useRouter();
    return (
        <DashboardLayout title="Campaign Monitoring">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Campaign Monitoring</h1>
                    <p style={{ color: 'var(--muted-foreground)', fontSize: '14px' }}>Real-time status and control of your AI-orchestrated marketing pipelines.</p>
                </div>
                <Button
                    onClick={() => router.push('/dashboard/campaigns/create')}
                    style={{ width: 'auto', padding: '10px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <Plus size={18} />
                    Create New Campaign
                </Button>
            </div>

            <CampaignTable />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginTop: '32px' }}>
                <MetricCard
                    title="ACTIVE THREADS"
                    value="12"
                    change="2"
                    trend="up"
                    icon={Activity}
                    iconColor="#10b981"
                    iconBg="rgba(16, 185, 129, 0.1)"
                />
                <MetricCard
                    title="TOKEN USAGE"
                    value="1.2M"
                    icon={Zap}
                    statusLabel="Daily quota: 85% used"
                    statusColor="var(--muted)"
                    iconColor="#f59e0b"
                    iconBg="rgba(245, 158, 11, 0.1)"
                />
                <MetricCard
                    title="SYSTEM HEALTH"
                    value="Optimal"
                    icon={CheckCircle}
                    statusLabel="Latency: 142ms"
                    statusColor="#10b981"
                    iconColor="#10b981"
                    iconBg="rgba(16, 185, 129, 0.1)"
                />
                <MetricCard
                    title="PAUSED"
                    value="3"
                    icon={PauseCircle}
                    statusLabel="Requires manual review"
                    statusColor="#f59e0b"
                    iconColor="#f59e0b"
                    iconBg="rgba(245, 158, 11, 0.1)"
                />
            </div>
        </DashboardLayout>
    );
}
