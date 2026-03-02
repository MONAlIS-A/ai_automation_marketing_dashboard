"use client";

import React from 'react';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { AuthHeader } from '@/components/layout/AuthHeader';
import { AuthFooter } from '@/components/layout/AuthFooter';

export default function LoginPage() {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            background: 'radial-gradient(circle at center, #111827 0%, #0b1120 100%)'
        }}>
            <AuthHeader />

            <main style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px 20px'
            }}>
                <LoginForm />
            </main>

            <AuthFooter />
        </div>
    );
}
