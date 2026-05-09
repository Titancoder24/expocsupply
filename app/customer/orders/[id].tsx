import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Check, Truck, MapPin, Package, Clock } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { StatusPill } from '@/components/ui/StatusPill';
import { useTheme } from '@/theme/ThemeProvider';
import { supabase } from '@/services/supabase';
import { formatINR } from '@/lib/format';

const STAGES: Array<{
  key: string;
  label: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
}> = [
  { key: 'placed', label: 'Order Confirmed', icon: Check },
  { key: 'vendor_accepted', label: 'Vendor Accepted', icon: Package },
  { key: 'transporter_accepted', label: 'Vehicle Assigned', icon: Truck },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: MapPin },
  { key: 'delivered', label: 'Delivered', icon: Clock },
];

const STATUS_RANK: Record<string, number> = {
  placed: 0,
  vendor_pending: 0,
  vendor_accepted: 1,
  transporter_pending: 1,
  transporter_accepted: 2,
  out_for_pickup: 2,
  picked_up: 3,
  in_transit: 3,
  out_for_delivery: 3,
  delivered: 4,
};

export default function OrderDetail() {
  const { tokens } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [order, setOrder] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      const { data: o } = await supabase
        .from('orders')
        .select('*')
        .eq('id', id)
        .maybeSingle();
      const { data: i } = await supabase
        .from('order_items')
        .select('*')
        .eq('order_id', id);
      setOrder(o);
      setItems(i ?? []);
    };
    load();
    const ch = supabase
      .channel(`order-${id}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'orders', filter: `id=eq.${id}` }, (payload) => {
        setOrder(payload.new);
      })
      .subscribe();
    return () => {
      void supabase.removeChannel(ch);
    };
  }, [id]);

  if (!order) {
    return (
      <Screen>
        <Header title="Order" />
        <Text style={{ padding: 16, color: tokens.color.textMuted }}>Loading…</Text>
      </Screen>
    );
  }

  const rank = STATUS_RANK[order.status as string] ?? 0;

  return (
    <Screen>
      <Header title={`#${order.order_number}`} />
      <View style={{ padding: 16, gap: 16 }}>
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary }}>
              Order #{order.order_number}
            </Text>
            <StatusPill
              label={(order.status as string).replaceAll('_', ' ')}
              variant={
                order.status === 'delivered'
                  ? 'success'
                  : order.status === 'cancelled'
                  ? 'danger'
                  : 'info'
              }
            />
          </View>

          <View style={{ marginTop: 16, flexDirection: 'row', alignItems: 'flex-start' }}>
            {STAGES.map((stage, idx) => {
              const reached = idx <= rank;
              const Icon = stage.icon;
              return (
                <View key={stage.key} style={{ flex: 1, alignItems: 'center' }}>
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: reached ? tokens.color.success : tokens.color.muted,
                    }}
                  >
                    <Icon size={20} color={reached ? '#FFFFFF' : tokens.color.textMuted} />
                  </View>
                  <Text
                    style={{
                      marginTop: 6,
                      fontSize: 11,
                      textAlign: 'center',
                      color: reached ? tokens.color.textPrimary : tokens.color.textMuted,
                      fontWeight: reached ? '700' : '500',
                    }}
                    numberOfLines={2}
                  >
                    {stage.label}
                  </Text>
                </View>
              );
            })}
          </View>
        </Card>

        <Card>
          <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary, marginBottom: 8 }}>
            Order Items
          </Text>
          {items.map((it) => (
            <View
              key={it.id}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingVertical: 6,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, color: tokens.color.textPrimary }}>{it.product_name}</Text>
                <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>
                  {it.quantity} {it.unit}
                </Text>
              </View>
              <Text style={{ fontSize: 13, fontWeight: '700', color: tokens.color.textPrimary }}>
                {formatINR(it.line_total)}
              </Text>
            </View>
          ))}
        </Card>

        <Card>
          <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary, marginBottom: 8 }}>
            Payment Summary
          </Text>
          <SummaryRow label="Subtotal" value={formatINR(order.subtotal)} />
          <SummaryRow label="Delivery" value={formatINR(order.delivery_charge)} />
          <SummaryRow label="GST" value={formatINR(order.gst_amount)} />
          <View style={{ height: 1, backgroundColor: tokens.color.border, marginVertical: 8 }} />
          <SummaryRow label="Total" value={formatINR(order.total_amount)} bold />
        </Card>
      </View>
    </Screen>
  );
}

function SummaryRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  const { tokens } = useTheme();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 }}>
      <Text style={{ fontSize: bold ? 16 : 13, fontWeight: bold ? '700' : '400', color: tokens.color.textPrimary }}>
        {label}
      </Text>
      <Text style={{ fontSize: bold ? 16 : 13, fontWeight: bold ? '700' : '600', color: tokens.color.textPrimary }}>
        {value}
      </Text>
    </View>
  );
}
