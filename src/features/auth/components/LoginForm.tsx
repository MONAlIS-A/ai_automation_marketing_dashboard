import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const handleSignIn = (e: React.FormEvent) => {
        e.preventDefault();
        router.push('/dashboard');
    };

    return (
        <div className="glass-card" style={{ padding: '48px', width: '100%', maxWidth: '480px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Sign In with Email</h1>
                <p style={{ color: 'var(--muted-foreground)', fontSize: '14px' }}>
                    Enter your credentials to access the marketing dashboard.
                </p>
            </div>

            <form onSubmit={handleSignIn} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                    <Input
                        icon={Mail}
                        placeholder="Enter Your Email"
                        type="email"
                        required
                    />
                </div>

                <div>
                    <Input
                        icon={Lock}
                        placeholder="Enter Your Password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        rightElement={
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        }
                    />
                    <div style={{ textAlign: 'right', marginTop: '8px' }}>
                        <a href="#" style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>Forgot Password?</a>
                    </div>
                </div>

                <Button type="submit">Sign In</Button>
            </form>

            <div style={{ margin: '32px 0', position: 'relative', textAlign: 'center' }}>
                <hr style={{ border: 'none', borderTop: '1px solid var(--card-border)' }} />
                <span style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: '#111827',
                    padding: '0 12px',
                    fontSize: '10px',
                    color: 'var(--muted)',
                    textTransform: 'uppercase'
                }}>
                    Or Sign In With
                </span>
            </div>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                <Button variant="social" style={{ width: '48px', height: '48px', padding: '0' }}>
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" width="20" />
                </Button>
                <Button variant="social" style={{ width: '48px', height: '48px', padding: '0' }}>
                    <svg viewBox="0 0 384 512" width="18" height="18">
                        <path fill="black" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                    </svg>
                </Button>
            </div>
        </div>
    );
};
