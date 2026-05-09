import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme/ThemeProvider';
import { verifyOtp, sendOtp } from '@/services/auth/otp';

export default function Verify() {
  const { tokens } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams<{ phone?: string }>();
  const phone = params.phone ?? '';
  const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);
  const inputs = useRef<Array<TextInput | null>>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const setDigit = (i: number, v: string) => {
    const digit = v.replace(/\D/g, '').slice(-1);
    setCode((prev) => {
      const next = [...prev];
      next[i] = digit;
      return next;
    });
    if (digit && i < 5) inputs.current[i + 1]?.focus();
  };

  const submit = async () => {
    setError(null);
    const joined = code.join('');
    if (joined.length !== 6) {
      setError('Enter the 6-digit OTP');
      return;
    }
    setLoading(true);
    const res = await verifyOtp(phone, joined);
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? 'OTP verification failed');
      return;
    }
    router.replace('/role-redirect');
  };

  const resend = async () => {
    setSeconds(30);
    await sendOtp(phone);
  };

  return (
    <Screen scroll={false}>
      <Header title="Verify OTP" />
      <View style={{ flex: 1, padding: 16, gap: 24 }}>
        <View style={{ gap: 8 }}>
          <Text style={{ fontSize: 22, fontWeight: '700', color: tokens.color.textPrimary }}>
            Verify your number
          </Text>
          <Text style={{ fontSize: 14, color: tokens.color.textSecondary }}>
            We sent a 6-digit code to {phone}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'space-between' }}>
          {code.map((d, i) => (
            <TextInput
              key={i}
              ref={(r) => {
                inputs.current[i] = r;
              }}
              value={d}
              onChangeText={(v) => setDigit(i, v)}
              keyboardType="number-pad"
              maxLength={1}
              style={{
                flex: 1,
                height: 56,
                borderRadius: 10,
                borderWidth: d ? 1.5 : 1,
                borderColor: d ? tokens.color.primary : tokens.color.border,
                backgroundColor: tokens.color.surface,
                textAlign: 'center',
                fontSize: 22,
                fontWeight: '700',
                color: tokens.color.textPrimary,
              }}
            />
          ))}
        </View>
        {error ? <Text style={{ color: tokens.color.danger, fontSize: 13 }}>{error}</Text> : null}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: tokens.color.textMuted, fontSize: 13 }}>
            {seconds > 0 ? `Resend in ${seconds}s` : 'Didn\'t receive it?'}
          </Text>
          {seconds === 0 ? (
            <Pressable onPress={resend}>
              <Text style={{ color: tokens.color.primary, fontWeight: '700' }}>Resend OTP</Text>
            </Pressable>
          ) : null}
        </View>
        <Button label="Verify & Continue" loading={loading} onPress={submit} />
      </View>
    </Screen>
  );
}
