import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { StepProgress } from '@/components/ui/StepProgress';
import { StickyCta } from '@/components/ui/StickyCta';
import { ProductImage } from '@/components/catalog/ProductImage';
import { useTheme } from '@/theme/ThemeProvider';
import { useCart } from '@/stores/cart';
import { formatINR } from '@/lib/format';

export default function StepMaterial() {
  const { tokens } = useTheme();
  const router = useRouter();
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const total = useCart((s) => s.totalItems());

  return (
    <Screen scroll={false} bottomBarHeight={84}>
      <Header title="Select Material" />
      <StepProgress step={3} total={7} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 120 }}>
        {items.length === 0 ? (
          <Text style={{ color: tokens.color.textMuted }}>
            Your cart is empty. Add materials before continuing.
          </Text>
        ) : null}
        {items.map((it) => (
          <Card key={it.productId} style={{ flexDirection: 'row', gap: 12 }}>
            <ProductImage brand={it.brand ?? null} size={56} />
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }} numberOfLines={1}>
                {it.name}
              </Text>
              <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>
                {formatINR(it.unitPrice)} / {it.unit}
              </Text>
            </View>
            <QuantityStepper
              size="sm"
              value={it.quantity}
              min={it.moq ?? 1}
              onChange={(n) => setQty(it.productId, n)}
            />
          </Card>
        ))}
      </ScrollView>
      <StickyCta>
        <Button
          label={`View Cart (${total})`}
          disabled={total === 0}
          onPress={() => router.push('/customer/book/time')}
        />
      </StickyCta>
    </Screen>
  );
}
