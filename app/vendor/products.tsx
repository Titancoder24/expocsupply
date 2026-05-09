import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/theme/ThemeProvider';

export default function VendorProducts() {
  const { tokens } = useTheme();
  return (
    <Screen>
      <Header title="My Products" />
      <Card style={{ margin: 16 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary }}>
          Catalog management
        </Text>
        <Text style={{ fontSize: 13, color: tokens.color.textSecondary, marginTop: 4 }}>
          Add new SKUs, edit prices, manage variants, update stock.
        </Text>
      </Card>
    </Screen>
  );
}
