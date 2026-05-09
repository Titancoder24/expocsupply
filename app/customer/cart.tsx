import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin, Trash2, ShoppingBag } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { StickyCta } from '@/components/ui/StickyCta';
import { ProductImage } from '@/components/catalog/ProductImage';
import { useTheme } from '@/theme/ThemeProvider';
import { useCart } from '@/stores/cart';
import { computeQuote } from '@/lib/quote';
import { formatINR } from '@/lib/format';

export default function Cart() {
  const { tokens } = useTheme();
  const router = useRouter();
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const quote = computeQuote(items);

  if (!items.length) {
    return (
      <Screen>
        <Header title="Cart" showBack={false} />
        <View style={{ alignItems: 'center', paddingTop: 80, gap: 16 }}>
          <View
            style={{
              width: 96,
              height: 96,
              borderRadius: 48,
              backgroundColor: tokens.color.muted,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ShoppingBag size={44} color={tokens.color.textMuted} />
          </View>
          <Text style={{ fontSize: 18, fontWeight: '700', color: tokens.color.textPrimary }}>
            Your cart is empty
          </Text>
          <Text
            style={{ fontSize: 14, color: tokens.color.textSecondary, textAlign: 'center', paddingHorizontal: 40 }}
          >
            Browse the catalog and add cement, steel, sand or aggregate.
          </Text>
          <Button label="Browse Categories" fullWidth={false} onPress={() => router.push('/customer/home')} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen scroll={false} bottomBarHeight={84}>
      <Header title={`My Cart (${items.length})`} showBack={false} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120, gap: 12 }}>
        <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <MapPin size={18} color={tokens.color.primary} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>Deliver to</Text>
            <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }}>
              Hyderabad, Telangana - 500072
            </Text>
          </View>
          <Pressable onPress={() => router.push('/customer/book/address')}>
            <Text style={{ color: tokens.color.accent, fontWeight: '700' }}>Change</Text>
          </Pressable>
        </Card>

        {items.map((it) => (
          <Card key={it.productId} style={{ flexDirection: 'row', gap: 12 }}>
            <ProductImage brand={it.brand ?? null} size={72} />
            <View style={{ flex: 1, gap: 6 }}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }} numberOfLines={2}>
                {it.name}
              </Text>
              <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>{it.unit}</Text>
              <Text style={{ fontSize: 13, fontWeight: '600', color: tokens.color.textSecondary }}>
                {formatINR(it.unitPrice)} / {it.unit}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
                <QuantityStepper
                  size="sm"
                  value={it.quantity}
                  min={it.moq ?? 1}
                  onChange={(n) => setQty(it.productId, n)}
                />
                <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary }}>
                  {formatINR(it.unitPrice * it.quantity)}
                </Text>
              </View>
            </View>
            <Pressable hitSlop={8} onPress={() => remove(it.productId)}>
              <Trash2 size={18} color={tokens.color.textMuted} />
            </Pressable>
          </Card>
        ))}

        <Card>
          <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary, marginBottom: 12 }}>
            Price Details
          </Text>
          <Row label="Total MRP" value={formatINR(quote.mrpTotal)} />
          <Row label="Delivery Charges" value={formatINR(quote.delivery)} />
          {quote.savings > 0 ? (
            <Row label="You Save" value={`- ${formatINR(quote.savings)}`} valueColor={tokens.color.success} />
          ) : null}
          <View style={{ height: 1, backgroundColor: tokens.color.border, marginVertical: 12 }} />
          <Row
            label="To Pay"
            value={formatINR(quote.total)}
            bold
          />
        </Card>
      </ScrollView>
      <StickyCta>
        <Button label="Proceed to Checkout" onPress={() => router.push('/customer/book/address')} />
      </StickyCta>
    </Screen>
  );
}

function Row({ label, value, valueColor, bold }: { label: string; value: string; valueColor?: string; bold?: boolean }) {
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
          color: valueColor ?? tokens.color.textPrimary,
        }}
      >
        {value}
      </Text>
    </View>
  );
}
