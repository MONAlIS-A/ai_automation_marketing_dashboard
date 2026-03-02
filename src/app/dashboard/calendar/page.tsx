"use client";

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { CalendarHeader } from '@/features/calendar/components/CalendarHeader';
import { CalendarGrid } from '@/features/calendar/components/CalendarGrid';

export default function CalendarPage() {
    return (
        <DashboardLayout title="Calendar">
            <CalendarHeader month="October" year={2023} />
            <CalendarGrid />
        </DashboardLayout>
    );
}
