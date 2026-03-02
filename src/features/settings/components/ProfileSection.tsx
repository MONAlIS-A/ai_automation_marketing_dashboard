"use client";

import React from 'react';
import { User, Camera, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export const ProfileSection = () => {
    return (
        <div className="settings-section">
            <h3 className="settings-label">
                <User size={20} className="text-blue-500" />
                Profile & Account
            </h3>

            <div style={{ display: 'flex', gap: '48px', alignItems: 'flex-start' }}>
                {/* Avatar Column */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 16px' }}>
                        <div style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '50%',
                            backgroundColor: '#3b82f6',
                            overflow: 'hidden',
                            border: '4px solid var(--card-border)'
                        }}>
                            <img src="https://ui-avatars.com/api/?name=Alex+Johnson&background=0D8ABC&color=fff&size=256" alt="Profile" />
                        </div>
                        <button style={{
                            position: 'absolute',
                            bottom: '0',
                            right: '0',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--accent)',
                            border: '3px solid var(--card-bg)',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer'
                        }}>
                            <Camera size={14} />
                        </button>
                    </div>
                    <span style={{ fontSize: '10px', color: 'var(--muted)', fontWeight: '700', textTransform: 'uppercase' }}>Profile Photo</span>
                </div>

                {/* Form Column */}
                <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: 'var(--muted)', marginBottom: '8px' }}>FULL NAME</label>
                        <Input defaultValue="Alex Johnson" style={{ paddingLeft: '16px' }} />
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: 'var(--muted)', marginBottom: '8px' }}>EMAIL ADDRESS</label>
                        <Input defaultValue="alex.johnson@company.com" style={{ paddingLeft: '16px' }} />
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: 'var(--muted)', marginBottom: '8px' }}>CURRENT ROLE</label>
                        <div style={{ position: 'relative' }}>
                            <select className="auth-input" style={{ appearance: 'none', paddingLeft: '16px' }}>
                                <option>Administrator</option>
                                <option>Operator</option>
                                <option>Viewer</option>
                            </select>
                            <ChevronDown size={14} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--muted)' }} />
                        </div>
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: 'var(--muted)', marginBottom: '8px' }}>PREFERRED LANGUAGE</label>
                        <div style={{ position: 'relative' }}>
                            <select className="auth-input" style={{ appearance: 'none', paddingLeft: '16px' }}>
                                <option>English (US)</option>
                                <option>Spanish</option>
                                <option>French</option>
                            </select>
                            <ChevronDown size={14} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--muted)' }} />
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--card-border)' }}>
                <button style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: '13px', cursor: 'pointer' }}>Cancel</button>
                <Button style={{ width: 'auto', padding: '10px 32px', backgroundColor: 'white', color: '#0b1120', fontWeight: '700' }}>Save Profile</Button>
            </div>
        </div>
    );
};
