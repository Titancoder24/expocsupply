import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react-native';
import { useTheme } from '@/theme/ThemeProvider';

export default function Addresses() {
  const { tokens } = useTheme();
  return (
    <Screen>
      <Header title="Saved Addresses" />
      <View style={{ padding: 16, gap: 12 }}>
        <Card>
          <Text style={{ fontSize: 14, fontWeight: '700' }}>Home</Text>
          <Text style={{ fontSize: 13, color: tokens.color.textSecondary, marginTop: 4 }}>
            12, Green Street, Coimbatore - 641001
          </Text>
        </Card>
        <Button label="Add New Address" leadingIcon={<Plus size={18} color="#FFFFFF" />} />
      </View>
    </Screen>
  );
}
