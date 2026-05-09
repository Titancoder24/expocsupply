import React from 'react';
import { Text } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { useTheme } from '@/theme/ThemeProvider';

export default function Invoices() {
  const { tokens } = useTheme();
  return (
    <Screen>
      <Header title="Invoices & GST" />
      <Text style={{ padding: 16, color: tokens.color.textSecondary }}>
        GST invoices for delivered orders are generated automatically. Open any past order to download the
        PDF.
      </Text>
    </Screen>
  );
}
