"use client";

import React from 'react';
import {
    LayoutDashboard,
    Megaphone,
    CheckSquare,
    Calendar,
    Settings,
    LogOut
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Sidebar = () => {
    const pathname = usePathname();

    const menuItems = [
        { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', section: 'MANAGEMENT' },
        { label: 'Campaigns', icon: Megaphone, href: '/dashboard/campaigns' },
        { label: 'Approvals', icon: CheckSquare, href: '/dashboard/approvals' },
        { label: 'Calendar', icon: Calendar, href: '/dashboard/calendar' },
        { label: 'Settings', icon: Settings, href: '/dashboard/settings', section: 'SYSTEM' },
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-logo">MARKETING AI</div>

            <div style={{ flex: 1 }}>
                {menuItems.map((item, index) => {
                    const isActive = pathname === item.href;
                    const showSection = item.section;

                    return (
                        <React.Fragment key={item.label}>
                            {showSection && (
                                <div className="sidebar-label" style={{ marginTop: index === 0 ? 0 : '16px' }}>
                                    {item.section}
                                </div>
                            )}
                            <div className="sidebar-section">
                                <Link href={item.href} className={`sidebar-item ${isActive ? 'active' : ''}`}>
                                    <item.icon size={20} />
                                    <span>{item.label}</span>
                                </Link>
                            </div>
                        </React.Fragment>
                    );
                })}
            </div>

            <div className="sidebar-section" style={{ marginTop: 'auto' }}>
                <Link href="/login" className="sidebar-item">
                    <LogOut size={20} />
                    <span>Logout</span>
                </Link>
            </div>
        </div>
    );
};
