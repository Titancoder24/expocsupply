import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProductImage } from '@/components/catalog/ProductImage';
import { useTheme } from '@/theme/ThemeProvider';
import { useProductsByCategory, useCategories } from '@/hooks/useCatalog';
import { useCart } from '@/stores/cart';
import { formatINR } from '@/lib/format';

export default function CategoryListing() {
  const { tokens } = useTheme();
  const params = useLocalSearchParams<{ slug: string }>();
  const slug = params.slug ?? 'cement';
  const router = useRouter();
  const { data: products = [] } = useProductsByCategory(slug);
  const { data: categories = [] } = useCategories();
  const add = useCart((s) => s.add);
  const cat = categories.find((c) => c.slug === slug);

  return (
    <Screen>
      <Stack.Screen options={{ title: cat?.name ?? slug }} />
      <Header title={cat?.name ?? 'Category'} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 12 }}>
          {categories.slice(0, 8).map((c) => {
            const active = c.slug === slug;
            return (
              <Pressable
                key={c.id}
                onPress={() => router.replace(`/category/${c.slug}` as never)}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 999,
                  backgroundColor: active ? tokens.color.accent : tokens.color.muted,
                }}
              >
                <Text
                  style={{
                    color: active ? '#FFFFFF' : tokens.color.textSecondary,
                    fontWeight: '700',
                    fontSize: 13,
                  }}
                >
                  {c.name}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={{ padding: 16, gap: 12 }}>
        {products.length === 0 ? (
          <Text style={{ color: tokens.color.textMuted, fontSize: 14 }}>
            No products available in this category yet.
          </Text>
        ) : null}
        {products.map((p) => (
          <Pressable key={p.id} onPress={() => router.push(`/product/${p.slug}` as never)}>
            <Card style={{ flexDirection: 'row', gap: 12 }}>
              <ProductImage brand={p.brand} size={96} />
              <View style={{ flex: 1, gap: 6 }}>
                <Text
                  style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }}
                  numberOfLines={2}
                >
                  {p.name}
                </Text>
                <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>{p.unit}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
                  <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary }}>
                    {formatINR(p.base_price)}
                  </Text>
                  <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>/ {p.unit}</Text>
                </View>
                <View style={{ marginTop: 4 }}>
                  <Button
                    label="Add to Cart"
                    size="sm"
                    fullWidth={false}
                    onPress={() =>
                      add({
                        productId: p.id,
                        name: p.name,
                        brand: p.brand ?? undefined,
                        unit: p.unit,
                        unitPrice: p.base_price,
                        mrp: p.mrp ?? undefined,
                        quantity: 10,
                        weightPerUnitKg: p.unit === 'bag' ? 50 : 0,
                      })
                    }
                  />
                </View>
              </View>
            </Card>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
