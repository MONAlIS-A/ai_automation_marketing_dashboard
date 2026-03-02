"use client";

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { CreateCampaignForm } from '@/features/campaigns/components/CreateCampaignForm';

export default function CreateCampaignPage() {
    return (
        <DashboardLayout title="Create New Campaign">
            <div style={{ padding: '20px 0' }}>
                <CreateCampaignForm />
            </div>
        </DashboardLayout>
    );
}
