import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Truck } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme/ThemeProvider';
import { useRouter } from 'expo-router';

export default function TransporterDashboard() {
  const { tokens } = useTheme();
  const router = useRouter();
  const [online, setOnline] = useState(false);

  return (
    <Screen padding={0}>
      <Header
        title="Available for Jobs"
        showBack={false}
        trailing={
          <Pressable
            onPress={() => setOnline((o) => !o)}
            style={{
              width: 44,
              height: 26,
              borderRadius: 13,
              backgroundColor: online ? tokens.color.primary : '#CBD5E1',
              justifyContent: 'center',
              paddingHorizontal: 2,
            }}
          >
            <View
              style={{
                width: 22,
                height: 22,
                borderRadius: 11,
                backgroundColor: '#FFFFFF',
                alignSelf: online ? 'flex-end' : 'flex-start',
              }}
            />
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <Card style={{ alignItems: 'center', paddingVertical: 32, gap: 16 }}>
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: tokens.color.successBg,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Truck size={64} color={tokens.color.primary} strokeWidth={1.5} />
          </View>
          <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary, textAlign: 'center' }}>
            {online ? 'You are online and will receive job requests.' : 'You are offline.'}
          </Text>
          {!online ? (
            <Button label="Go Online" onPress={() => setOnline(true)} fullWidth={false} />
          ) : (
            <Button
              label="Simulate Job Offer"
              variant="secondary"
              fullWidth={false}
              onPress={() => router.push('/transporter/onboarding/10')}
            />
          )}
        </Card>

        <Card>
          <Text style={{ fontSize: 14, fontWeight: '700', marginBottom: 8 }}>Today</Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 22, fontWeight: '800', color: tokens.color.primary }}>3</Text>
              <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>Trips</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 22, fontWeight: '800', color: tokens.color.primary }}>₹2,800</Text>
              <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>Earned</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 22, fontWeight: '800', color: tokens.color.primary }}>4.8</Text>
              <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>Rating</Text>
            </View>
          </View>
        </Card>
      </ScrollView>
    </Screen>
  );
}
