import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight, LogOut, User, MapPin, Bell, ShieldCheck, FileText, HelpCircle } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/theme/ThemeProvider';
import { useAuth } from '@/services/auth/AuthProvider';

const ROWS = [
  { key: 'profile', label: 'My Profile', icon: User },
  { key: 'addresses', label: 'Saved Addresses', icon: MapPin },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'security', label: 'Security & Passcode', icon: ShieldCheck },
  { key: 'invoices', label: 'Invoices & GST', icon: FileText },
  { key: 'support', label: 'Help & Support', icon: HelpCircle },
] as const;

export default function Account() {
  const { tokens } = useTheme();
  const router = useRouter();
  const { profile, signOut } = useAuth();

  return (
    <Screen>
      <Header title="Account" showBack={false} />
      <View style={{ padding: 16, gap: 16 }}>
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: tokens.color.primary,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 20, fontWeight: '800' }}>
                {(profile?.full_name ?? 'C').slice(0, 1)}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary }}>
                {profile?.full_name ?? 'C-Supply Customer'}
              </Text>
              <Text style={{ fontSize: 13, color: tokens.color.textMuted }}>{profile?.phone ?? '—'}</Text>
            </View>
          </View>
        </Card>

        <Card padding={0}>
          {ROWS.map((row, idx) => {
            const Icon = row.icon;
            return (
              <Pressable
                key={row.key}
                onPress={() => router.push(`/customer/${row.key}` as never)}
                style={{
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderBottomWidth: idx === ROWS.length - 1 ? 0 : 1,
                  borderBottomColor: tokens.color.border,
                }}
              >
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: tokens.color.muted,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={18} color={tokens.color.primary} />
                </View>
                <Text
                  style={{
                    flex: 1,
                    marginLeft: 12,
                    fontSize: 15,
                    fontWeight: '500',
                    color: tokens.color.textPrimary,
                  }}
                >
                  {row.label}
                </Text>
                <ChevronRight size={18} color={tokens.color.textMuted} />
              </Pressable>
            );
          })}
        </Card>

        <Pressable
          onPress={async () => {
            await signOut();
            router.replace('/');
          }}
          style={{
            paddingVertical: 14,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <LogOut size={18} color={tokens.color.danger} />
          <Text style={{ color: tokens.color.danger, fontWeight: '700' }}>Logout</Text>
        </Pressable>
      </View>
    </Screen>
  );
}
