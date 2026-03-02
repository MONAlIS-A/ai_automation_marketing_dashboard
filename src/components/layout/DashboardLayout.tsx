"use client";

import React from 'react';
import { Sidebar } from './Sidebar';
import { DashboardHeader } from './DashboardHeader';

export const DashboardLayout = ({
    children,
    title = "Main Dashboard"
}: {
    children: React.ReactNode;
    title?: string;
}) => {
    return (
        <div className="dashboard-layout">
            <Sidebar />
            <div className="main-content">
                <DashboardHeader title={title} />
                <div className="content-area">
                    {children}
                </div>
            </div>
        </div>
    );
};
