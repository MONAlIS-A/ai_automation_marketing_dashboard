"use client";

import React, { useState } from 'react';
import {
    Mail,
    Globe,
    Target,
    Calendar,
    Wand2,
    Lightbulb,
    ChevronDown
} from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export const CreateCampaignForm = () => {
    const [selectedChannels, setSelectedChannels] = useState<string[]>(['Email']);

    const toggleChannel = (channel: string) => {
        if (selectedChannels.includes(channel)) {
            setSelectedChannels(selectedChannels.filter(c => c !== channel));
        } else {
            setSelectedChannels([...selectedChannels, channel]);
        }
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Create New Campaign</h1>
                <p style={{ color: 'var(--muted-foreground)', fontSize: '14px' }}>Configure your AI-powered marketing workflow and generate cross-channel content in seconds.</p>
            </div>

            <div className="glass-card" style={{ padding: '40px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* Campaign Name */}
                    <div>
                        <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: 'var(--muted)', marginBottom: '8px', textTransform: 'uppercase' }}>CAMPAIGN NAME</label>
                        <Input placeholder="e.g., Summer 2024 Product Launch" />
                    </div>

                    {/* Description */}
                    <div>
                        <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: 'var(--muted)', marginBottom: '8px', textTransform: 'uppercase' }}>DESCRIPTION</label>
                        <textarea
                            className="auth-input"
                            placeholder="e.g., Summer 2024 Product Launch"
                            style={{ minHeight: '120px', resize: 'vertical', paddingTop: '12px', paddingLeft: '16px' }}
                        ></textarea>
                    </div>

                    {/* Select Channels */}
                    <div>
                        <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: 'var(--muted)', marginBottom: '8px', textTransform: 'uppercase' }}>SELECT CHANNELS</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                            {[
                                { id: 'Email', icon: Mail },
                                { id: 'Social', icon: Globe },
                                { id: 'Meta Ads', icon: Target },
                            ].map((channel) => (
                                <button
                                    key={channel.id}
                                    type="button"
                                    onClick={() => toggleChannel(channel.id)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        border: `1px solid ${selectedChannels.includes(channel.id) ? 'var(--accent)' : 'var(--input-border)'}`,
                                        backgroundColor: selectedChannels.includes(channel.id) ? 'rgba(59, 130, 246, 0.1)' : 'var(--input-bg)',
                                        color: selectedChannels.includes(channel.id) ? 'var(--foreground)' : 'var(--muted)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        fontSize: '14px'
                                    }}
                                >
                                    <channel.icon size={18} color={selectedChannels.includes(channel.id) ? 'var(--accent)' : 'var(--muted)'} />
                                    {channel.id}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Content Type & Launch Date Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: 'var(--muted)', marginBottom: '8px', textTransform: 'uppercase' }}>CONTENT TYPE</label>
                            <div style={{ position: 'relative' }}>
                                <select className="auth-input" style={{ appearance: 'none', paddingLeft: '16px' }}>
                                    <option>Newsletter Bundle</option>
                                    <option>Social Media Pack</option>
                                    <option>Ads Carousel</option>
                                </select>
                                <ChevronDown size={14} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: 'var(--muted)', marginBottom: '8px', textTransform: 'uppercase' }}>LAUNCH DATE</label>
                            <Input icon={Calendar} placeholder="06/01/2024" type="text" />
                        </div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                        <a href="#" style={{ fontSize: '13px', color: 'var(--muted)', textDecoration: 'none' }}>Save as Draft</a>
                        <Button style={{ width: 'auto', padding: '12px 32px', display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'white', color: '#0b1120', fontWeight: '700' }}>
                            <Wand2 size={18} />
                            Create Campaign
                        </Button>
                    </div>
                </div>
            </div>

            {/* Pro Tip */}
            <div className="glass-card" style={{ marginTop: '24px', padding: '16px 20px', display: 'flex', gap: '16px', alignItems: 'flex-start', backgroundColor: 'rgba(59, 130, 246, 0.05)', borderColor: 'rgba(59, 130, 246, 0.2)' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', flexShrink: 0 }}>
                    <Lightbulb size={18} />
                </div>
                <div>
                    <h4 style={{ fontSize: '12px', fontWeight: '700', marginBottom: '4px' }}>Pro Tip</h4>
                    <p style={{ fontSize: '11px', color: 'var(--muted-foreground)', lineHeight: '1.6' }}>
                        Selecting multiple channels allows the AI to maintain consistent messaging across your entire campaign ecosystem while adapting the format for each platform.
                    </p>
                </div>
            </div>
        </div>
    );
};
