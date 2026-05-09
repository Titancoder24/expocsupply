import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Heart, ShoppingCart, Star } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusPill } from '@/components/ui/StatusPill';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { StickyCta } from '@/components/ui/StickyCta';
import { ProductImage } from '@/components/catalog/ProductImage';
import { useTheme } from '@/theme/ThemeProvider';
import { useProduct, useProductVariants } from '@/hooks/useCatalog';
import { useCart } from '@/stores/cart';
import { formatINR } from '@/lib/format';

export default function ProductDetail() {
  const { tokens } = useTheme();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const { data: product } = useProduct(slug ?? '');
  const { data: variants = [] } = useProductVariants(product?.id ?? null);
  const add = useCart((s) => s.add);
  const [favorited, setFavorited] = useState(false);

  const cheapestMOQ = variants.length
    ? Math.min(...variants.map((v: any) => v.moq))
    : 1;
  const [qty, setQty] = useState(cheapestMOQ);
  React.useEffect(() => setQty(cheapestMOQ), [cheapestMOQ]);

  if (!product) {
    return (
      <Screen>
        <Header title="Product" />
        <View style={{ padding: 16 }}>
          <Text style={{ color: tokens.color.textMuted }}>Loading…</Text>
        </View>
      </Screen>
    );
  }

  // Pick best matching variant for current quantity
  const bestVariant = [...variants]
    .filter((v: any) => v.moq <= qty)
    .sort((a: any, b: any) => b.moq - a.moq)[0];

  const unitPrice = bestVariant?.price_per_unit ?? product.base_price;

  return (
    <Screen scroll={false} bottomBarHeight={84}>
      <Stack.Screen options={{ title: product.name }} />
      <Header
        title="Product Detail"
        trailing={
          <Pressable onPress={() => setFavorited((f) => !f)} hitSlop={8}>
            <Heart
              size={22}
              color={favorited ? tokens.color.danger : tokens.color.textPrimary}
              fill={favorited ? tokens.color.danger : 'transparent'}
            />
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120, gap: 16 }}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 32,
            backgroundColor: tokens.color.muted,
            borderRadius: 24,
          }}
        >
          <ProductImage brand={product.brand} size={180} variant="hero" />
        </View>

        <View>
          <Text style={{ fontSize: 22, fontWeight: '700', color: tokens.color.textPrimary }}>
            {product.name}
          </Text>
          <Text style={{ fontSize: 13, color: tokens.color.textMuted, marginTop: 4 }}>
            {product.unit} {product.brand ? `| ${product.brand}` : ''}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }}>
              {(product.rating ?? 0).toFixed(1)}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={14}
                  color={tokens.color.star}
                  fill={s <= Math.round(product.rating ?? 0) ? tokens.color.star : 'transparent'}
                />
              ))}
            </View>
            <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>
              ({product.review_count ?? 0} reviews)
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
            <Text style={{ fontSize: 22, fontWeight: '800', color: tokens.color.textPrimary }}>
              {formatINR(unitPrice)}
            </Text>
            <Text style={{ fontSize: 13, color: tokens.color.textMuted }}>/ {product.unit}</Text>
          </View>
          <StatusPill
            label={product.stock_qty > 0 ? 'In Stock' : 'Out of Stock'}
            variant={product.stock_qty > 0 ? 'success' : 'danger'}
          />
        </View>

        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <Text style={{ fontSize: 15, fontWeight: '700', color: tokens.color.textPrimary }}>Quantity</Text>
              <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>
                Min. {cheapestMOQ} {product.unit}
              </Text>
            </View>
            <QuantityStepper value={qty} min={cheapestMOQ} onChange={setQty} />
          </View>
        </Card>

        {variants.length > 1 ? (
          <Card>
            <Text style={{ fontSize: 15, fontWeight: '700', color: tokens.color.textPrimary, marginBottom: 8 }}>
              Bulk Tiers
            </Text>
            {variants.map((v: any) => (
              <View
                key={v.id}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingVertical: 6,
                  borderBottomColor: tokens.color.border,
                }}
              >
                <Text style={{ fontSize: 13, color: tokens.color.textSecondary }}>
                  {v.tier_name} (MOQ {v.moq} {product.unit})
                </Text>
                <Text style={{ fontSize: 13, fontWeight: '700', color: tokens.color.textPrimary }}>
                  {formatINR(v.price_per_unit)} / {product.unit}
                </Text>
              </View>
            ))}
          </Card>
        ) : null}

        <Card>
          <Text style={{ fontSize: 15, fontWeight: '700', color: tokens.color.textPrimary, marginBottom: 8 }}>
            Product Description
          </Text>
          <Text style={{ fontSize: 14, lineHeight: 20, color: tokens.color.textSecondary }}>
            {product.description}
          </Text>
        </Card>
      </ScrollView>
      <StickyCta>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Pressable
            onPress={() => router.push('/customer/cart')}
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              backgroundColor: tokens.color.muted,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ShoppingCart size={22} color={tokens.color.textPrimary} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Button
              label="Add to Cart"
              onPress={() => {
                add({
                  productId: product.id,
                  variantId: bestVariant?.id,
                  name: product.name,
                  brand: product.brand ?? undefined,
                  unit: product.unit,
                  unitPrice,
                  mrp: product.mrp ?? undefined,
                  quantity: qty,
                  weightPerUnitKg: bestVariant?.weight_per_unit_kg ?? (product.unit === 'bag' ? 50 : 0),
                  moq: cheapestMOQ,
                });
                router.push('/customer/cart');
              }}
            />
          </View>
        </View>
      </StickyCta>
    </Screen>
  );
}
