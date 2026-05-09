import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Truck } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { BrandLockup } from '@/components/ui/Brand';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme/ThemeProvider';

export default function TransporterWelcome() {
  const { tokens } = useTheme();
  const router = useRouter();
  return (
    <Screen scroll={false}>
      <View style={{ flex: 1, padding: 24, justifyContent: 'space-between' }}>
        <View style={{ alignItems: 'center', paddingTop: 80, gap: 24 }}>
          <BrandLockup size={88} />
          <View style={{ alignItems: 'center', gap: 4 }}>
            <Text style={{ fontSize: 24, fontWeight: '800', color: tokens.color.textPrimary }}>Deliver More</Text>
            <Text style={{ fontSize: 24, fontWeight: '800', color: tokens.color.primary }}>Earn More</Text>
          </View>
          <View
            style={{
              width: 200,
              height: 120,
              borderRadius: 16,
              backgroundColor: tokens.color.successBg,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Truck size={64} color={tokens.color.primary} strokeWidth={1.5} />
          </View>
        </View>
        <View style={{ gap: 12 }}>
          <Button label="Join Now" onPress={() => router.push('/transporter/onboarding/1')} />
          <Pressable onPress={() => router.push('/auth/login')} style={{ alignItems: 'center', paddingVertical: 12 }}>
            <Text style={{ color: tokens.color.textMuted, fontSize: 13 }}>
              Already have an account?{' '}
              <Text style={{ color: tokens.color.primary, fontWeight: '700' }}>Login</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}
