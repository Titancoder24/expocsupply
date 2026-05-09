import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { StatusPill } from '@/components/ui/StatusPill';
import { useTheme } from '@/theme/ThemeProvider';
import { supabase } from '@/services/supabase';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/services/auth/AuthProvider';
import { formatINR } from '@/lib/format';
import { useRouter } from 'expo-router';

export default function Orders() {
  const { tokens } = useTheme();
  const router = useRouter();
  const { profile } = useAuth();
  const { data: orders = [] } = useQuery({
    queryKey: ['orders', profile?.id],
    queryFn: async () => {
      if (!profile?.id) return [];
      const { data } = await supabase
        .from('orders')
        .select('id, order_number, status, total_amount, created_at, delivery_date, delivery_slot')
        .eq('customer_id', profile.id)
        .order('created_at', { ascending: false });
      return data ?? [];
    },
    enabled: Boolean(profile?.id),
  });

  return (
    <Screen>
      <Header title="My Orders" showBack={false} />
      {!orders.length ? (
        <View style={{ alignItems: 'center', padding: 32, gap: 8 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary }}>No orders yet</Text>
          <Text style={{ fontSize: 13, color: tokens.color.textSecondary, textAlign: 'center' }}>
            Place your first order from the home screen.
          </Text>
        </View>
      ) : null}
      <View style={{ padding: 16, gap: 12 }}>
        {orders.map((o) => (
          <Pressable key={o.id} onPress={() => router.push(`/customer/orders/${o.id}` as never)}>
            <Card>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }}>
                  #{o.order_number}
                </Text>
                <StatusPill
                  label={(o.status as string).replaceAll('_', ' ')}
                  variant={
                    o.status === 'delivered' ? 'success' : o.status === 'cancelled' ? 'danger' : 'info'
                  }
                />
              </View>
              <Text style={{ marginTop: 6, fontSize: 13, color: tokens.color.textMuted }}>
                {new Date(o.created_at as string).toLocaleString()}
              </Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
                <Text style={{ fontSize: 13, color: tokens.color.textSecondary }}>
                  {o.delivery_date ?? 'Scheduled'}
                </Text>
                <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary }}>
                  {formatINR(o.total_amount as number)}
                </Text>
              </View>
            </Card>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
