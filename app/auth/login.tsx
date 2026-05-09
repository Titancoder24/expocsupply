import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight, Phone } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Button } from '@/components/ui/Button';
import { BrandLockup } from '@/components/ui/Brand';
import { Input } from '@/components/ui/Input';
import { useTheme } from '@/theme/ThemeProvider';
import { sendOtp } from '@/services/auth/otp';

export default function Login() {
  const { tokens } = useTheme();
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setError(null);
    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 10 || !/^[6-9]/.test(digits)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    setLoading(true);
    const fullPhone = `+91${digits}`;
    const res = await sendOtp(fullPhone);
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? 'Failed to send OTP. Try again.');
      return;
    }
    router.push({ pathname: '/auth/verify', params: { phone: fullPhone } });
  };

  return (
    <Screen scroll={false} background={tokens.color.background}>
      <Header title="Login" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, padding: 16, gap: 24, justifyContent: 'space-between' }}
      >
        <View style={{ gap: 24, alignItems: 'center', paddingTop: 32 }}>
          <BrandLockup size={72} />
          <View style={{ gap: 8, alignItems: 'center', paddingHorizontal: 24 }}>
            <Text
              style={{ fontSize: 22, fontWeight: '700', color: tokens.color.textPrimary, textAlign: 'center' }}
            >
              Welcome to C-Supply
            </Text>
            <Text
              style={{ fontSize: 14, color: tokens.color.textSecondary, textAlign: 'center', lineHeight: 20 }}
            >
              Enter your mobile number to log in or sign up. We&apos;ll send you a one-time code.
            </Text>
          </View>
          <View style={{ width: '100%', gap: 12 }}>
            <Input
              label="Mobile Number"
              prefix="+91"
              keyboardType="number-pad"
              maxLength={10}
              value={phone}
              onChangeText={(t) => setPhone(t.replace(/\D/g, ''))}
              placeholder="98765 43210"
              leadingIcon={<Phone size={18} color={tokens.color.textMuted} />}
              errorText={error ?? undefined}
            />
            <Text style={{ fontSize: 12, color: tokens.color.textMuted, lineHeight: 18 }}>
              By continuing, you agree to our{' '}
              <Text style={{ color: tokens.color.primary, fontWeight: '600' }}>Terms</Text> and{' '}
              <Text style={{ color: tokens.color.primary, fontWeight: '600' }}>Privacy Policy</Text>.
            </Text>
          </View>
        </View>
        <View style={{ gap: 12 }}>
          <Button
            label="Send OTP"
            loading={loading}
            trailingIcon={<ChevronRight size={18} color="#FFFFFF" />}
            onPress={submit}
          />
          <Text style={{ textAlign: 'center', color: tokens.color.textMuted, fontSize: 12 }}>
            Demo numbers: +91 9000000001-5 use OTP 123456
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
