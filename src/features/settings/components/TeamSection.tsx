"use client";

import React from 'react';
import { Users, MoreVertical, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const team = [
    { name: 'Alex Johnson', email: 'alex.j@company.com', role: 'ADMIN', status: 'Active', color: '#3b82f6' },
    { name: 'Sarah Chen', email: 'sarah.c@company.com', role: 'OPERATOR', status: 'Active', color: '#10b981' },
];

export const TeamSection = () => {
    return (
        <div className="settings-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--card-border)' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '16px', fontWeight: '700', margin: 0 }}>
                    <Users size={20} className="text-blue-500" />
                    Team & Roles
                </h3>
                <Button style={{ width: 'auto', padding: '6px 16px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Plus size={14} />
                    Invite User
                </Button>
            </div>

            <div className="tableContainer">
                <table style={{ background: 'transparent' }}>
                    <thead>
                        <tr>
                            <th>USER</th>
                            <th>ROLE</th>
                            <th>STATUS</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {team.map((member) => (
                            <tr key={member.email}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{
                                            width: '32px',
                                            height: '32px',
                                            borderRadius: '50%',
                                            backgroundColor: member.color,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '12px',
                                            fontWeight: '700',
                                            color: 'white'
                                        }}>
                                            {member.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '13px', fontWeight: '600' }}>{member.name}</div>
                                            <div style={{ fontSize: '11px', color: 'var(--muted)' }}>{member.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <span style={{
                                        fontSize: '10px',
                                        fontWeight: '700',
                                        padding: '4px 10px',
                                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                                        color: '#3b82f6',
                                        borderRadius: '4px'
                                    }}>
                                        {member.role}
                                    </span>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10b981', fontSize: '11px', fontWeight: '600' }}>
                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                                        {member.status}
                                    </div>
                                </td>
                                <td>
                                    <MoreVertical size={16} color="var(--muted)" style={{ cursor: 'pointer' }} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
