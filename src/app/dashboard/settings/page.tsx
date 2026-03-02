"use client";

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ProfileSection } from '@/features/settings/components/ProfileSection';
import { PasswordSection } from '@/features/settings/components/PasswordSection';
import { NotificationSection } from '@/features/settings/components/NotificationSection';
import { TeamSection } from '@/features/settings/components/TeamSection';

export default function SettingsPage() {
    return (
        <DashboardLayout title="Account Settings">
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <div style={{ marginBottom: '40px' }}>
                    <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Account Settings</h1>
                    <p style={{ color: 'var(--muted-foreground)', fontSize: '14px' }}>
                        Manage your profile, team permissions, and platform preferences.
                    </p>
                </div>

                <ProfileSection />
                <PasswordSection />
                <NotificationSection />
                <TeamSection />
            </div>
        </DashboardLayout>
    );
}
