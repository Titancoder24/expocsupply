import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/theme/ThemeProvider';

export default function VendorOrders() {
  const { tokens } = useTheme();
  return (
    <Screen>
      <Header title="Orders" />
      <Card style={{ margin: 16 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary }}>
          Incoming orders queue
        </Text>
        <Text style={{ fontSize: 13, color: tokens.color.textSecondary, marginTop: 4 }}>
          Accept or decline incoming orders. Mark ready for pickup once packed.
        </Text>
      </Card>
    </Screen>
  );
}
