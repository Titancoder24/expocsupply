import React from 'react';
import { View, Text } from 'react-native';
import { Bell } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/theme/ThemeProvider';

const ITEMS = [
  { title: 'Order #CS123456789 placed', body: 'Your order is being reviewed by the supplier.', when: 'Just now' },
  { title: 'Vendor accepted', body: 'Sri Balaji Building Materials accepted your order.', when: '2 min ago' },
  { title: 'Vehicle assigned', body: 'A 6-wheeler is on the way to pickup.', when: '8 min ago' },
];

export default function Notifications() {
  const { tokens } = useTheme();
  return (
    <Screen>
      <Header title="Notifications" />
      <View style={{ padding: 16, gap: 12 }}>
        {ITEMS.map((it, idx) => (
          <Card key={idx} style={{ flexDirection: 'row', gap: 12 }}>
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: tokens.color.muted,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Bell size={18} color={tokens.color.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }}>{it.title}</Text>
              <Text style={{ fontSize: 13, color: tokens.color.textSecondary }}>{it.body}</Text>
              <Text style={{ fontSize: 11, color: tokens.color.textMuted, marginTop: 4 }}>{it.when}</Text>
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
