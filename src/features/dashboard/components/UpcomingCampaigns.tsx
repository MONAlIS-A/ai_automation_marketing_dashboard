"use client";

import React from 'react';
import { Calendar, MoreVertical, Instagram, Mail, Twitter } from 'lucide-react';

const campaigns = [
    { id: '1', name: 'Spring Collection Teaser', model: 'GPT-4 Turbo', date: 'Oct 24, 2023 09:00 AM', channel: 'Instagram', status: 'Scheduled', icon: Instagram, iconColor: '#E1306C' },
    { id: '2', name: 'B2B Newsletter Automation', model: 'Claude 3 Opus', date: 'Oct 26, 2023 10:30 AM', channel: 'Email', status: 'Draft', icon: Mail, iconColor: '#3b82f6' },
    { id: '3', name: 'Product Launch Video Hooks', model: 'Stable Diffusion XL', date: 'Oct 24, 2023 09:00 AM', channel: 'Twitter', status: 'Scheduled', icon: Twitter, iconColor: '#1DA1F2' },
];

export const UpcomingCampaigns = () => {
    return (
        <div className="tableContainer" style={{ padding: '0 0 20px 0' }}>
            <div style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Upcoming Scheduled Campaigns</h3>
                    <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>Automated AI content workflow queue for the next 7 days.</p>
                </div>
                <button style={{
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    color: 'var(--accent)',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '8px 16px',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer'
                }}>
                    View Calendar
                </button>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Campaign Name</th>
                        <th>AI Model</th>
                        <th>Scheduled Date</th>
                        <th>Target Channel</th>
                        <th>Status</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {campaigns.map((camp) => (
                        <tr key={camp.id}>
                            <td>
                                <div style={{ fontWeight: '600' }}>{camp.name}</div>
                                <div style={{ fontSize: '10px', color: 'var(--muted)' }}>ID: CAM-492{camp.id}</div>
                            </td>
                            <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: camp.id === '1' ? '#A855F7' : camp.id === '2' ? '#3b82f6' : '#F97316' }} />
                                    {camp.model}
                                </div>
                            </td>
                            <td style={{ color: 'var(--muted-foreground)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Calendar size={14} />
                                    {camp.date}
                                </div>
                            </td>
                            <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,255,255,0.05)', padding: '4px 12px', borderRadius: '4px', width: 'fit-content' }}>
                                    <camp.icon size={14} color={camp.iconColor} />
                                    <span style={{ fontSize: '12px' }}>{camp.channel}</span>
                                </div>
                            </td>
                            <td>
                                <span className="badge" style={{
                                    backgroundColor: camp.status === 'Scheduled' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                                    color: camp.status === 'Scheduled' ? 'var(--accent)' : 'var(--muted)'
                                }}>
                                    {camp.status}
                                </span>
                            </td>
                            <td>
                                <MoreVertical size={16} color="var(--muted)" style={{ cursor: 'pointer' }} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div style={{ textAlign: 'center', marginTop: '20px' }}>
                <button style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: '12px', cursor: 'pointer' }}>
                    Show All Campaigns
                </button>
            </div>
        </div>
    );
};
