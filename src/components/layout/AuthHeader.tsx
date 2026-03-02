"use client";

import React from 'react';
import { HelpCircle } from 'lucide-react';

export const AuthHeader = () => {
    return (
        <header style={{
            padding: '24px 48px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
            <div style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '1px' }}>
                MARKETING AI
            </div>
            <a href="#" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--muted-foreground)',
                fontSize: '14px'
            }}>
                <HelpCircle size={18} />
                Support
            </a>
        </header>
    );
};
