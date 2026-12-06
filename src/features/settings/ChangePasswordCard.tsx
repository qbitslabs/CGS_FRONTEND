/* Staff can replace their password. The server revokes every refresh session. */
import React, { useState } from 'react';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input } from '../../components/ui';
import { AuthService } from '../../services/auth.service';
import { useAuth } from '../../context/AuthContext';

export const ChangePasswordCard: React.FC = () => {
  const { logout } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [sending, setSending] = useState(false);

  const sendCode = async () => {
    setError('');
    setNote('');
    setSending(true);
    try {
      await AuthService.sendChangePasswordOtp();
      setNote('A 6-digit code was sent to your email.');
    } catch (err: any) {
      setError(err?.message || 'Could not send the code.');
    } finally {
      setSending(false);
    }
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      await AuthService.changePassword(currentPassword, newPassword, otp.trim());
      await logout();
    } catch (err: any) {
      setError(err?.message || 'Could not update password.');
      setSaving(false);
    }
  };

  return (
    <Card padding="lg">
      <CardHeader>
        <div>
          <CardTitle>Password</CardTitle>
          <CardDescription>Changing your password signs you out of every clinic session.</CardDescription>
        </div>
      </CardHeader>
      <form onSubmit={onSubmit}>
        <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: 420 }}>
          <Input
            label="Current password"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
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
          <Input
            label="Email code"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            inputMode="numeric"
            maxLength={6}
            placeholder="6-digit code"
            required
          />
          {note ? <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{note}</span> : null}
          {error ? <span style={{ color: 'var(--status-error)', fontSize: 13 }}>{error}</span> : null}
          <div style={{ display: 'flex', gap: 8 }}>
            <Button type="button" variant="outline" disabled={sending} onClick={sendCode}>
              {sending ? 'Sending…' : 'Send code'}
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Updating…' : 'Update password'}
            </Button>
          </div>
        </CardContent>
      </form>
    </Card>
  );
};
