import React from 'react';
import { View, Text, ScrollView, Pressable, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, MapPin, Search, ShieldCheck, Truck, BadgePercent, Calculator } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { useTheme } from '@/theme/ThemeProvider';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CategoryTile } from '@/components/ui/CategoryIcon';
import { Button } from '@/components/ui/Button';
import { useCategories, useBrands } from '@/hooks/useCatalog';
import { useAuth } from '@/services/auth/AuthProvider';

export default function CustomerHome() {
  const { tokens } = useTheme();
  const router = useRouter();
  const { profile } = useAuth();
  const { data: categories = [] } = useCategories();
  const { data: brands = [] } = useBrands();
  const { width } = useWindowDimensions();
  const tilesPerRow = width >= 768 ? 6 : 4;
  const tileWidth = `${(100 - (tilesPerRow + 1) * 2) / tilesPerRow}%`;

  return (
    <Screen padding={0}>
      {/* Top header */}
      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 12,
          paddingBottom: 12,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: tokens.color.surface,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <MapPin size={18} color={tokens.color.primary} />
          <View>
            <Text style={{ fontSize: 11, color: tokens.color.textMuted }}>Deliver to</Text>
            <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }}>
              {profile?.full_name ? 'Hyderabad, Telangana' : 'Set delivery location'}
            </Text>
          </View>
        </View>
        <Pressable hitSlop={8} onPress={() => router.push('/customer/notifications')}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: tokens.color.muted,
            }}
          >
            <Bell size={20} color={tokens.color.textPrimary} />
            <View
              style={{
                position: 'absolute',
                top: 6,
                right: 8,
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: tokens.color.danger,
              }}
            />
          </View>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 80, gap: 20 }}>
        {/* Search */}
        <Pressable
          onPress={() => router.push('/customer/search')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            backgroundColor: tokens.color.surface,
            borderRadius: 12,
            paddingHorizontal: 14,
            paddingVertical: 12,
            borderWidth: 1,
            borderColor: tokens.color.border,
          }}
        >
          <Search size={18} color={tokens.color.textMuted} />
          <Text style={{ color: tokens.color.textMuted, fontSize: 14 }}>Search materials, brands…</Text>
        </Pressable>

        {/* Hero promo */}
        <View
          style={{
            borderRadius: 16,
            backgroundColor: tokens.color.primary,
            padding: 20,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            overflow: 'hidden',
          }}
        >
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '700', lineHeight: 24 }}>
              All Your Construction Materials,
            </Text>
            <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '700', lineHeight: 24 }}>
              One Click Away.
            </Text>
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              <Button
                label="Order Now"
                size="sm"
                fullWidth={false}
                onPress={() => router.push('/category/cement')}
              />
            </View>
          </View>
          <View
            style={{
              width: 96,
              height: 96,
              borderRadius: 48,
              backgroundColor: 'rgba(255,255,255,0.12)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Truck size={56} color="#FFFFFF" strokeWidth={1.5} />
          </View>
        </View>

        {/* Categories */}
        <View>
          <SectionHeader title="Shop by Category" actionLabel="View All" onPressAction={() => router.push('/category/cement')} />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {categories.slice(0, 8).map((c) => (
              <Pressable
                key={c.id}
                onPress={() => router.push(`/category/${c.slug}` as never)}
                style={{ width: tileWidth as never }}
              >
                <CategoryTile slug={c.slug} label={c.name} />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Top brands */}
        <View>
          <SectionHeader title="Top Brands" actionLabel="View All" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              {brands.map((b) => (
                <View
                  key={b.id}
                  style={{
                    width: 96,
                    height: 64,
                    backgroundColor: tokens.color.surface,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: tokens.color.border,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ color: tokens.color.textPrimary, fontSize: 12, fontWeight: '700' }}>
                    {b.name}
                  </Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Why C-Supply */}
        <View>
          <SectionHeader title="Why Choose C-Supply" />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {[
              { icon: <ShieldCheck size={22} color={tokens.color.primary} />, label: 'Best Quality\nProducts' },
              { icon: <Truck size={22} color={tokens.color.primary} />, label: 'On Time\nDelivery' },
              { icon: <BadgePercent size={22} color={tokens.color.primary} />, label: 'Competitive\nPrices' },
            ].map((it, idx) => (
              <Card key={idx} style={{ flex: 1, alignItems: 'center', gap: 8, paddingVertical: 16 }}>
                {it.icon}
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: tokens.color.textPrimary,
                    textAlign: 'center',
                  }}
                >
                  {it.label}
                </Text>
              </Card>
            ))}
          </View>
        </View>

        {/* Calculator */}
        <Pressable onPress={() => router.push('/customer/calculator')}>
          <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: tokens.color.muted,
              }}
            >
              <Calculator size={22} color={tokens.color.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: '700', color: tokens.color.textPrimary }}>
                Material Calculator
              </Text>
              <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>
                Bill of materials by area + construction type
              </Text>
            </View>
          </Card>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}
