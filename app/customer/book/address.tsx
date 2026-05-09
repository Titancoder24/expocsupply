import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Search } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StepProgress } from '@/components/ui/StepProgress';
import { StickyCta } from '@/components/ui/StickyCta';
import { useTheme } from '@/theme/ThemeProvider';
import { useBooking } from '@/stores/booking';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/services/supabase';
import { useAuth } from '@/services/auth/AuthProvider';

export default function StepAddress() {
  const { tokens } = useTheme();
  const router = useRouter();
  const { addressId, set } = useBooking();
  const { profile } = useAuth();

  const { data: addresses = [] } = useQuery({
    queryKey: ['addresses', profile?.id],
    queryFn: async () => {
      if (!profile?.id) return [];
      const { data } = await supabase
        .from('addresses')
        .select('id, label, line1, city, state, pincode, is_default')
        .eq('profile_id', profile.id);
      return data ?? [];
    },
    enabled: Boolean(profile?.id),
  });

  // Demo placeholders if no saved addresses yet
  const demoAddresses =
    addresses.length === 0
      ? [
          {
            id: 'demo-home',
            label: 'Home',
            line1: '12, Green Street',
            city: 'Coimbatore',
            state: 'Tamil Nadu',
            pincode: '641001',
            is_default: true,
          },
          {
            id: 'demo-site',
            label: 'Site Address',
            line1: 'Building Construction, Avinashi Road',
            city: 'Coimbatore',
            state: 'Tamil Nadu',
            pincode: '641037',
            is_default: false,
          },
        ]
      : addresses;

  const [selected, setSelected] = useState<string | null>(addressId ?? demoAddresses[0]?.id ?? null);

  return (
    <Screen scroll={false} bottomBarHeight={84}>
      <Header title="Delivery Address" />
      <StepProgress step={1} total={7} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 120 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            backgroundColor: tokens.color.surface,
            borderRadius: 10,
            paddingHorizontal: 12,
            paddingVertical: 10,
            borderWidth: 1,
            borderColor: tokens.color.border,
          }}
        >
          <Search size={16} color={tokens.color.textMuted} />
          <Text style={{ color: tokens.color.textMuted, fontSize: 14 }}>Search address</Text>
        </View>

        {demoAddresses.map((a) => {
          const isSel = selected === a.id;
          return (
            <Pressable key={a.id} onPress={() => setSelected(a.id)}>
              <Card selected={isSel}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 15, fontWeight: '700', color: tokens.color.textPrimary }}>
                      {a.label}
                    </Text>
                    <Text style={{ fontSize: 13, color: tokens.color.textSecondary, marginTop: 4 }}>
                      {a.line1}, {a.city} - {a.pincode}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 11,
                      borderWidth: isSel ? 0 : 1.5,
                      borderColor: tokens.color.border,
                      backgroundColor: isSel ? tokens.color.primary : 'transparent',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {isSel ? (
                      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#FFFFFF' }} />
                    ) : null}
                  </View>
                </View>
              </Card>
            </Pressable>
          );
        })}

        <Pressable>
          <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderStyle: 'dashed' }}>
            <Plus size={20} color={tokens.color.primary} />
            <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.primary }}>
              Add New Address
            </Text>
          </Card>
        </Pressable>
      </ScrollView>
      <StickyCta>
        <Button
          label="Continue"
          disabled={!selected}
          onPress={() => {
            set({ addressId: selected });
            router.push('/customer/book/gst');
          }}
        />
      </StickyCta>
    </Screen>
  );
}
