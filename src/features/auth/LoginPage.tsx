/* Clinic staff sign-in form against the live CGS auth API.
 * No demo accounts or hardcoded doctor names on this screen. */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Lock, Mail, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Card } from '../../components/ui';
import { AuthService } from '../../services/auth.service';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email.trim(), password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const sendResetCode = async () => {
    setError('');
    setNote('');
    setIsLoading(true);
    try {
      await AuthService.sendForgotPasswordOtp(email.trim());
      setNote('A 6-digit code was sent to that email.');
    } catch (err: any) {
      setError(err.message || 'Could not send the code.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await AuthService.resetForgotPassword(email.trim(), otp.trim(), newPassword);
      setForgotOpen(false);
      setOtp('');
      setNewPassword('');
      setNote('Password updated. Sign in with the new password.');
    } catch (err: any) {
      setError(err.message || 'Could not update the password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-app)',
        padding: '24px',
      }}
    >
      <div style={{ width: '100%', maxWidth: '440px' }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: 'var(--radius-xl)',
              backgroundColor: 'var(--c-primary-700)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '12px',
              boxShadow: '0 4px 14px rgba(15, 118, 110, 0.35)',
            }}
          >
            <Activity size={28} />
          </div>
          <h1
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-heading)',
              letterSpacing: '-0.02em',
            }}
          >
            Clinic Growth System
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '4px' }}>
            Operational Portal for Doctors & Clinic Staff
          </p>
        </div>

        {/* Login Card */}
        <Card padding="lg" style={{ boxShadow: 'var(--shadow-md)' }}>
          {error && (
            <div
              style={{
                padding: '12px',
                backgroundColor: 'var(--status-error-bg)',
                border: '1px solid var(--status-error-border)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--status-error)',
                fontSize: '13px',
                marginBottom: '16px',
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Input
              label="Work Email"
              type="email"
              placeholder="e.g. doctor@clinicgrowth.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail size={16} />}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock size={16} />}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isLoading}
              rightIcon={<ArrowRight size={16} />}
            >
              Sign In to Clinic Dashboard
            </Button>
            <button
              type="button"
              onClick={() => { setForgotOpen((open) => !open); setError(''); }}
              style={{ background: 'none', border: 'none', color: 'var(--c-primary-700)', fontSize: 13, cursor: 'pointer', textAlign: 'left' }}
            >
              Forgot password
            </button>
            {note ? <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{note}</span> : null}
          </form>

          {forgotOpen ? (
            <form onSubmit={resetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: 16 }}>
              <Input
                label="Email code"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                inputMode="numeric"
                maxLength={6}
                placeholder="6-digit code"
                required
              />
              <Input
                label="New password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={8}
                required
              />
              <div style={{ display: 'flex', gap: 8 }}>
                <Button type="button" variant="outline" onClick={sendResetCode} disabled={isLoading}>
                  Send code
                </Button>
                <Button type="submit" disabled={isLoading}>
                  Set new password
                </Button>
              </div>
            </form>
          ) : null}
        </Card>
      </div>
    </div>
  );
};
