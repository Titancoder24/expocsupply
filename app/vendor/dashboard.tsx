import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Bell,
  CheckCircle2,
  ChevronRight,
  Clock,
  IndianRupee,
  PackagePlus,
  ShieldAlert,
  ShoppingBag,
  Users,
  Boxes,
  Wallet,
} from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/theme/ThemeProvider';
import { formatINR } from '@/lib/format';

const KPIS = [
  { label: 'Today Orders', value: '12', bg: '#DCFCE7', fg: '#15803D', icon: ShoppingBag },
  { label: 'Pending Orders', value: '08', bg: '#FFEDD5', fg: '#C2410C', icon: Clock },
  { label: 'Revenue (Today)', value: formatINR(24650), bg: '#EDE9FE', fg: '#5B21B6', icon: IndianRupee },
  { label: 'Low Stock Items', value: '03', bg: '#FEE2E2', fg: '#B91C1C', icon: ShieldAlert },
];

const QUICK = [
  { key: 'add-product', label: 'Add Product', icon: PackagePlus },
  { key: 'update-price', label: 'Update Price', icon: IndianRupee },
  { key: 'update-stock', label: 'Update Stock', icon: Boxes },
  { key: 'open-slot', label: 'Open / Close Slot', icon: Clock },
  { key: 'accept-orders', label: 'Accept Orders', icon: CheckCircle2 },
  { key: 'team', label: 'Team', icon: Users },
];

const ROWS = [
  { key: 'profile', label: 'My Profile' },
  { key: 'bank', label: 'Bank Details' },
  { key: 'documents', label: 'Business Documents' },
  { key: 'support', label: 'Support & Help' },
];

export default function VendorDashboard() {
  const { tokens } = useTheme();
  const router = useRouter();

  return (
    <Screen padding={0}>
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>Welcome,</Text>
            <Text style={{ fontSize: 18, fontWeight: '800', color: tokens.color.textPrimary }}>
              Sri Balaji Building Materials
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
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
            </View>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 80 }}>
        {/* KPI grid */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {KPIS.map((k) => {
            const Icon = k.icon;
            return (
              <Card key={k.label} style={{ width: '47%', backgroundColor: k.bg, borderColor: 'transparent' }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Icon size={22} color={k.fg} />
                </View>
                <Text style={{ fontSize: 12, color: k.fg, marginTop: 8 }}>{k.label}</Text>
                <Text style={{ fontSize: 24, fontWeight: '800', color: k.fg, marginTop: 4 }}>{k.value}</Text>
              </Card>
            );
          })}
        </View>

        {/* Quick actions */}
        <View>
          <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary, marginBottom: 12 }}>
            Quick Actions
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {QUICK.map((q) => {
              const Icon = q.icon;
              return (
                <Pressable
                  key={q.key}
                  onPress={() => router.push(`/vendor/${q.key}` as never)}
                  style={{
                    width: '30%',
                    backgroundColor: tokens.color.surface,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: tokens.color.border,
                    paddingVertical: 16,
                    paddingHorizontal: 8,
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <Icon size={22} color={tokens.color.primary} />
                  <Text
                    style={{
                      textAlign: 'center',
                      fontSize: 12,
                      fontWeight: '600',
                      color: tokens.color.textPrimary,
                    }}
                  >
                    {q.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Additional list */}
        <View>
          <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary, marginBottom: 12 }}>
            Additional
          </Text>
          <Card padding={0}>
            {ROWS.map((r, idx) => (
              <Pressable
                key={r.key}
                style={{
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderBottomWidth: idx === ROWS.length - 1 ? 0 : 1,
                  borderBottomColor: tokens.color.border,
                }}
              >
                <Wallet size={18} color={tokens.color.primary} />
                <Text
                  style={{
                    flex: 1,
                    marginLeft: 12,
                    fontSize: 15,
                    fontWeight: '500',
                    color: tokens.color.textPrimary,
                  }}
                >
                  {r.label}
                </Text>
                <ChevronRight size={18} color={tokens.color.textMuted} />
              </Pressable>
            ))}
          </Card>
        </View>
      </ScrollView>
    </Screen>
  );
}
