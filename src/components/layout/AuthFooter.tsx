"use client";

import React from 'react';

export const AuthFooter = () => {
    return (
        <footer style={{
            padding: '48px',
            textAlign: 'center',
            color: 'var(--muted-foreground)',
            fontSize: '12px'
        }}>
            <p style={{ marginBottom: '12px' }}>
                2026 Marketing AI Orchestration. all rights reserved.
            </p>
            <div style={{ display: 'flex', gap: '24px', justifyContent: 'center' }}>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
            </div>
        </footer>
    );
};
