import React from 'react';
import { View, Text, ScrollView, Pressable, useWindowDimensions } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { ShieldCheck, Truck, BadgePercent, ArrowRight, Sparkles } from 'lucide-react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { Button } from '@/components/ui/Button';
import { BrandLockup, BrandWordmark } from '@/components/ui/Brand';
import { Card } from '@/components/ui/Card';
import { CategoryTile } from '@/components/ui/CategoryIcon';

const CATEGORIES = [
  { slug: 'cement', label: 'Cement' },
  { slug: 'steel', label: 'Steel' },
  { slug: 'bricks', label: 'Bricks' },
  { slug: 'sand', label: 'Sand' },
  { slug: 'aggregate', label: 'Aggregate' },
  { slug: 'paints', label: 'Paints' },
  { slug: 'tmt-bars', label: 'TMT Bars' },
  { slug: 'tiles', label: 'Tiles' },
];

export default function PublicHome() {
  const { tokens } = useTheme();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width >= 768;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: tokens.color.background }}
      contentContainerStyle={{ paddingBottom: 64 }}
    >
      {/* Top nav */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: 16,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <BrandWordmark />
        <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
          {isWide && (
            <>
              <Link href="/category/cement" style={{ color: tokens.color.textSecondary, fontWeight: '600' }}>
                Catalog
              </Link>
              <Link href="/about" style={{ color: tokens.color.textSecondary, fontWeight: '600' }}>
                About
              </Link>
              <Link href="/blog" style={{ color: tokens.color.textSecondary, fontWeight: '600' }}>
                Blog
              </Link>
            </>
          )}
          <Pressable onPress={() => router.push('/auth/login')}>
            <Text style={{ color: tokens.color.primary, fontWeight: '700' }}>Login</Text>
          </Pressable>
          <Button label="Get Started" size="sm" fullWidth={false} onPress={() => router.push('/auth/login')} />
        </View>
      </View>

      {/* Hero */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 24,
          paddingBottom: 40,
          backgroundColor: tokens.color.primary,
          borderRadius: 0,
        }}
      >
        <View
          style={{
            maxWidth: 1200,
            alignSelf: 'center',
            width: '100%',
            flexDirection: isWide ? 'row' : 'column',
            gap: 24,
            alignItems: 'center',
          }}
        >
          <View style={{ flex: 1, gap: 16 }}>
            <View
              style={{
                alignSelf: 'flex-start',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 999,
                backgroundColor: 'rgba(255,255,255,0.12)',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Sparkles size={14} color="#FFFFFF" />
              <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>
                India&apos;s vertical marketplace for builders
              </Text>
            </View>
            <Text
              style={{
                color: '#FFFFFF',
                fontSize: isWide ? 44 : 32,
                fontWeight: '800',
                lineHeight: isWide ? 52 : 38,
              }}
            >
              Build Faster. Build Better.
            </Text>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 16, lineHeight: 24 }}>
              Cement, steel, sand, aggregate, bricks, paints and TMT bars. Verified suppliers,
              same-day delivery, GST invoicing. One platform end-to-end.
            </Text>
            <View style={{ flexDirection: 'row', gap: 12, marginTop: 8 }}>
              <Button
                label="Get Started"
                fullWidth={false}
                trailingIcon={<ArrowRight size={18} color="#FFFFFF" />}
                onPress={() => router.push('/auth/login')}
              />
              <Button
                label="Browse Catalog"
                variant="ghost"
                fullWidth={false}
                onPress={() => router.push('/category/cement')}
                style={{ borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.4)' }}
              />
            </View>
            <View style={{ flexDirection: 'row', gap: 32, marginTop: 16, flexWrap: 'wrap' }}>
              {[
                { value: '2,400+', label: 'Verified vendors' },
                { value: '50,000+', label: 'Orders delivered' },
                { value: '40+', label: 'Cities served' },
              ].map((s) => (
                <View key={s.label}>
                  <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '800' }}>{s.value}</Text>
                  <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>{s.label}</Text>
                </View>
              ))}
            </View>
          </View>
          <View
            style={{
              width: isWide ? 360 : '100%',
              maxWidth: 360,
              padding: 20,
              backgroundColor: 'rgba(255,255,255,0.08)',
              borderRadius: 24,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.18)',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <BrandLockup tone="inverse" size={88} />
            <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, textAlign: 'center' }}>
              Material calculator, GST invoicing, live tracking and 7-step checkout.
              Designed for the Indian construction industry.
            </Text>
            <Button
              label="Become a Supplier"
              variant="primary"
              fullWidth
              onPress={() => router.push('/vendor/welcome')}
            />
            <Button
              label="Drive a Truck"
              variant="ghost"
              fullWidth
              onPress={() => router.push('/transporter/welcome')}
              style={{ borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' }}
            />
          </View>
        </View>
      </View>

      {/* Shop by category */}
      <View style={{ padding: 20, maxWidth: 1200, alignSelf: 'center', width: '100%', gap: 16 }}>
        <View
          style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Text
            style={{ fontSize: 22, fontWeight: '700', color: tokens.color.textPrimary }}
          >
            Shop by Category
          </Text>
          <Pressable onPress={() => router.push('/category/cement')}>
            <Text style={{ color: tokens.color.accent, fontWeight: '700' }}>View All</Text>
          </Pressable>
        </View>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          {CATEGORIES.map((c) => {
            const w = isWide ? '15.5%' : '23%';
            return (
              <Pressable
                key={c.slug}
                onPress={() => router.push(`/category/${c.slug}` as never)}
                style={{ width: w as never }}
              >
                <CategoryTile slug={c.slug} label={c.label} />
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Why C-Supply */}
      <View style={{ padding: 20, maxWidth: 1200, alignSelf: 'center', width: '100%' }}>
        <Text style={{ fontSize: 22, fontWeight: '700', color: tokens.color.textPrimary, marginBottom: 16 }}>
          Why Choose C-Supply
        </Text>
        <View style={{ flexDirection: isWide ? 'row' : 'column', gap: 12 }}>
          {[
            {
              icon: <ShieldCheck size={28} color={tokens.color.primary} />,
              title: 'Verified suppliers',
              body: 'Every vendor goes through GST + KYC verification before they list.',
            },
            {
              icon: <Truck size={28} color={tokens.color.primary} />,
              title: 'On-time delivery',
              body: 'Live tracking, photo proof, and OTP verification on every drop.',
            },
            {
              icon: <BadgePercent size={28} color={tokens.color.primary} />,
              title: 'Best rates',
              body: 'Bulk MOQ pricing tiers and transparent delivery charges.',
            },
          ].map((f) => (
            <Card key={f.title} style={{ flex: 1, gap: 8 }}>
              {f.icon}
              <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary }}>{f.title}</Text>
              <Text style={{ fontSize: 14, color: tokens.color.textSecondary, lineHeight: 20 }}>
                {f.body}
              </Text>
            </Card>
          ))}
        </View>
      </View>

      {/* CTA strip */}
      <View
        style={{
          marginHorizontal: 20,
          marginTop: 24,
          padding: 28,
          borderRadius: 24,
          backgroundColor: tokens.color.primary,
          maxWidth: 1200,
          alignSelf: 'center',
          width: 'auto',
        }}
      >
        <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginBottom: 6 }}>
          Place your first order in under 2 minutes
        </Text>
        <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, marginBottom: 16 }}>
          OTP login. Saved addresses. GST invoicing. Live tracking from pickup to drop.
        </Text>
        <Button
          label="Get Started"
          fullWidth={false}
          onPress={() => router.push('/auth/login')}
          trailingIcon={<ArrowRight size={18} color="#FFFFFF" />}
        />
      </View>

      {/* Footer */}
      <View
        style={{
          marginTop: 40,
          padding: 24,
          backgroundColor: tokens.color.surface,
          borderTopWidth: 1,
          borderTopColor: tokens.color.border,
          alignItems: 'center',
          gap: 8,
        }}
      >
        <BrandWordmark size={20} />
        <Text style={{ color: tokens.color.textMuted, fontSize: 13, textAlign: 'center' }}>
          © {new Date().getFullYear()} C-Supply. Construction Materials, Delivered.
        </Text>
        <View style={{ flexDirection: 'row', gap: 16, marginTop: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/about" style={{ color: tokens.color.textSecondary, fontSize: 13 }}>About</Link>
          <Link href="/blog" style={{ color: tokens.color.textSecondary, fontSize: 13 }}>Blog</Link>
          <Link href="/contact" style={{ color: tokens.color.textSecondary, fontSize: 13 }}>Contact</Link>
          <Link href="/privacy" style={{ color: tokens.color.textSecondary, fontSize: 13 }}>Privacy</Link>
          <Link href="/terms" style={{ color: tokens.color.textSecondary, fontSize: 13 }}>Terms</Link>
        </View>
      </View>
    </ScrollView>
  );
}
