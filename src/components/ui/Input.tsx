"use client";

import React, { forwardRef } from 'react';
import { LucideIcon } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon?: LucideIcon;
    rightElement?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ icon: Icon, rightElement, className = '', ...props }, ref) => {
        return (
            <div className="auth-input-group">
                {Icon && (
                    <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}>
                        <Icon size={18} />
                    </div>
                )}
                <input
                    ref={ref}
                    className={`auth-input ${className}`}
                    style={{ paddingRight: rightElement ? '48px' : '16px' }}
                    {...props}
                />
                {rightElement && (
                    <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)' }}>
                        {rightElement}
                    </div>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
