"use client";

import React from 'react';
import { Lock } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export const PasswordSection = () => {
    return (
        <div className="settings-section">
            <h3 className="settings-label">
                <Lock size={20} className="text-blue-500" />
                Change Password
            </h3>

            <div>
                <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: 'var(--muted)', marginBottom: '8px' }}>NEW PASSWORD</label>
                <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ flex: 1 }}>
                        <Input type="password" placeholder="••••••••••••" style={{ paddingLeft: '16px' }} />
                    </div>
                    <Button style={{ width: 'auto', padding: '0 32px' }}>Update Password</Button>
                </div>
            </div>
        </div>
    );
};
