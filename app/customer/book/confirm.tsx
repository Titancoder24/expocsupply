import React from 'react';
import { View, Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme/ThemeProvider';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/services/supabase';

export default function StepConfirm() {
  const { tokens } = useTheme();
  const router = useRouter();
  const { orderId } = useLocalSearchParams<{ orderId: string }>();

  const { data: order } = useQuery({
    queryKey: ['order', orderId],
    queryFn: async () => {
      if (!orderId) return null;
      const { data } = await supabase
        .from('orders')
        .select('id, order_number, total_amount, delivery_date, delivery_slot')
        .eq('id', orderId)
        .maybeSingle();
      return data;
    },
    enabled: Boolean(orderId),
  });

  return (
    <Screen scroll={false}>
      <Header title="Booking Confirmed" showBack={false} />
      <View style={{ flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <View
          style={{
            width: 96,
            height: 96,
            borderRadius: 48,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: tokens.color.successBg,
          }}
        >
          <Check size={48} color={tokens.color.success} strokeWidth={3} />
        </View>
        <Text
          style={{ fontSize: 22, fontWeight: '800', color: tokens.color.textPrimary, textAlign: 'center' }}
        >
          Your order has been placed successfully!
        </Text>
        <View style={{ alignItems: 'center', marginTop: 8 }}>
          <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>Order ID</Text>
          <Text
            style={{ fontSize: 18, fontWeight: '700', color: tokens.color.textPrimary, marginTop: 4 }}
          >
            {order?.order_number ?? '—'}
          </Text>
        </View>
        {order?.delivery_date ? (
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>Estimated Delivery</Text>
            <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }}>
              {new Date(order.delivery_date).toLocaleDateString('en-IN')} {order.delivery_slot ?? ''}
            </Text>
          </View>
        ) : null}
        <View style={{ width: '100%', gap: 12, marginTop: 24 }}>
          <Button
            label="Track Order"
            onPress={() => router.replace(`/customer/orders/${order?.id ?? ''}` as never)}
          />
          <Button
            label="Back to Home"
            variant="secondary"
            onPress={() => router.replace('/customer/home')}
          />
        </View>
      </View>
    </Screen>
  );
}
