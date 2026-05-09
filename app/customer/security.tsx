import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme/ThemeProvider';

export default function Security() {
  const { tokens } = useTheme();
  return (
    <Screen>
      <Header title="Security & Passcode" />
      <View style={{ padding: 16, gap: 12 }}>
        <Card>
          <Text style={{ fontSize: 14, fontWeight: '700' }}>4-digit Passcode</Text>
          <Text style={{ fontSize: 12, color: tokens.color.textMuted, marginTop: 4 }}>
            Used for quick login on this device.
          </Text>
        </Card>
        <Button label="Change Passcode" />
        <Button label="Sign Out from All Devices" variant="secondary" />
      </View>
    </Screen>
  );
}
