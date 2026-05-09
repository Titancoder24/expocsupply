import React from 'react';
import { Text } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/theme/ThemeProvider';

export default function Support() {
  const { tokens } = useTheme();
  return (
    <Screen>
      <Header title="Help & Support" />
      <Card style={{ margin: 16, gap: 12 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary }}>
          We&apos;re here to help
        </Text>
        <Text style={{ fontSize: 14, color: tokens.color.textSecondary }}>
          Talk to support on WhatsApp, email, or phone — we reply within one business day.
        </Text>
        <Button label="Open WhatsApp" />
        <Button label="Email Support" variant="secondary" />
      </Card>
    </Screen>
  );
}
