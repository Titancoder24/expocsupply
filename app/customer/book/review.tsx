import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StepProgress } from '@/components/ui/StepProgress';
import { StickyCta } from '@/components/ui/StickyCta';
import { useTheme } from '@/theme/ThemeProvider';
import { useCart } from '@/stores/cart';
import { useBooking } from '@/stores/booking';
import { computeQuote } from '@/lib/quote';
import { formatINR } from '@/lib/format';
import { supabase } from '@/services/supabase';
import { useAuth } from '@/services/auth/AuthProvider';

export default function StepReview() {
  const { tokens } = useTheme();
  const router = useRouter();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const booking = useBooking();
  const { profile } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const quote = computeQuote(items);

  const submit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      if (!profile?.id) throw new Error('Not signed in');
      const { data: order, error: oErr } = await supabase
        .from('orders')
        .insert({
          customer_id: profile.id,
          delivery_address_id: booking.addressId?.startsWith('demo-') ? null : booking.addressId,
          status: 'placed',
          payment_status: 'pending',
          payment_method: 'cod',
          delivery_mode: booking.delivery.mode,
          delivery_date: booking.delivery.date,
          delivery_slot: booking.delivery.slot,
          total_weight_kg: quote.totalWeightKg,
          vehicle_class_required: quote.vehicleClass,
          subtotal: quote.subtotal,
          delivery_charge: quote.delivery,
          commission: quote.commission,
          gst_amount: quote.gst,
          total_amount: quote.total,
          vehicle_entry: booking.vehicleEntry,
        })
        .select()
        .single();
      if (oErr) throw oErr;

      const lines = items.map((it) => ({
        order_id: order.id,
        product_id: it.productId,
        variant_id: it.variantId ?? null,
        product_name: it.name,
        unit: it.unit,
        quantity: it.quantity,
        unit_price: it.unitPrice,
        weight_per_unit_kg: it.weightPerUnitKg ?? 0,
        line_total: it.unitPrice * it.quantity,
      }));
      if (lines.length) {
        await supabase.from('order_items').insert(lines);
      }
      clear();
      booking.reset();
      router.replace({ pathname: '/customer/book/confirm', params: { orderId: order.id } });
    } catch (e: any) {
      setError(e?.message ?? 'Could not place the order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen scroll={false} bottomBarHeight={84}>
      <Header title="Review Order" />
      <StepProgress step={6} total={7} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 120 }}>
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>Deliver To</Text>
            <Pressable onPress={() => router.push('/customer/book/address')}>
              <Text style={{ color: tokens.color.accent, fontWeight: '700', fontSize: 13 }}>Change</Text>
            </Pressable>
          </View>
          <Text style={{ marginTop: 4, fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }}>
            Selected delivery address
          </Text>
        </Card>

        <Card>
          <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary, marginBottom: 8 }}>
            Order Items ({items.length})
          </Text>
          {items.map((it) => (
            <View
              key={it.productId}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingVertical: 6,
                borderBottomWidth: 0,
              }}
            >
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: tokens.color.textPrimary }} numberOfLines={1}>
                  {it.name}
                </Text>
                <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>
                  {it.quantity} {it.unit}
                </Text>
              </View>
              <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }}>
                {formatINR(it.unitPrice * it.quantity)}
              </Text>
            </View>
          ))}
        </Card>

        <Card>
          <Row label="Item Total" value={formatINR(quote.subtotal)} />
          <Row label="Delivery Charges" value={formatINR(quote.delivery)} />
          <Row label="GST (18%)" value={formatINR(quote.gst)} />
          <View style={{ height: 1, backgroundColor: tokens.color.border, marginVertical: 12 }} />
          <Row label="Total Amount" value={formatINR(quote.total)} bold />
        </Card>

        {error ? (
          <Text style={{ color: tokens.color.danger, fontSize: 13 }}>{error}</Text>
        ) : null}
      </ScrollView>
      <StickyCta>
        {submitting ? (
          <ActivityIndicator color={tokens.color.primary} />
        ) : (
          <Button label="Continue to Pay" disabled={items.length === 0} onPress={submit} />
        )}
      </StickyCta>
    </Screen>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  const { tokens } = useTheme();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 }}>
      <Text
        style={{
          fontSize: bold ? 16 : 14,
          fontWeight: bold ? '700' : '400',
          color: tokens.color.textPrimary,
        }}
      >
        {label}
      </Text>
      <Text
        style={{
          fontSize: bold ? 18 : 14,
          fontWeight: bold ? '700' : '600',
          color: tokens.color.textPrimary,
        }}
      >
        {value}
      </Text>
    </View>
  );
}
