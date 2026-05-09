import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { RadioCard } from '@/components/ui/RadioCard';
import { StepProgress } from '@/components/ui/StepProgress';
import { StickyCta } from '@/components/ui/StickyCta';
import { useTheme } from '@/theme/ThemeProvider';
import { useBooking } from '@/stores/booking';

const SLOTS = ['8 AM - 12 PM', '12 PM - 4 PM', '4 PM - 8 PM'];

export default function StepTime() {
  const { tokens } = useTheme();
  const router = useRouter();
  const booking = useBooking();
  const [mode, setMode] = useState<'instant' | 'schedule'>(booking.delivery.mode);
  const today = new Date();
  today.setDate(today.getDate() + 1);
  const defaultDate = today.toISOString().slice(0, 10);
  const [date, setDate] = useState(booking.delivery.date ?? defaultDate);
  const [slot, setSlot] = useState(booking.delivery.slot ?? SLOTS[0]);

  return (
    <Screen scroll={false} bottomBarHeight={84}>
      <Header title="Delivery Time" />
      <StepProgress step={4} total={7} />
      <View style={{ padding: 16, gap: 12 }}>
        <RadioCard
          title="Instant Delivery"
          subtitle="Within 2-4 hours"
          selected={mode === 'instant'}
          onPress={() => setMode('instant')}
        />
        <RadioCard
          title="Schedule Delivery"
          subtitle="Pick a date and slot"
          selected={mode === 'schedule'}
          onPress={() => setMode('schedule')}
        />

        {mode === 'schedule' ? (
          <Card style={{ gap: 12 }}>
            <Text style={{ fontSize: 13, color: tokens.color.textSecondary, fontWeight: '500' }}>Select Date</Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderWidth: 1,
                borderColor: tokens.color.border,
                borderRadius: 10,
                paddingHorizontal: 12,
                paddingVertical: 12,
              }}
            >
              <Text style={{ color: tokens.color.textPrimary, fontSize: 14, fontWeight: '600' }}>
                {new Date(date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </Text>
              <Calendar size={18} color={tokens.color.textMuted} />
            </View>

            <Text style={{ fontSize: 13, color: tokens.color.textSecondary, fontWeight: '500', marginTop: 6 }}>
              Select Time Slot
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {SLOTS.map((s) => {
                const active = slot === s;
                return (
                  <Pressable
                    key={s}
                    onPress={() => setSlot(s)}
                    style={{
                      flex: 1,
                      paddingVertical: 12,
                      borderRadius: 8,
                      borderWidth: active ? 0 : 1,
                      borderColor: tokens.color.border,
                      backgroundColor: active ? tokens.color.primary : tokens.color.surface,
                      alignItems: 'center',
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: '700',
                        color: active ? '#FFFFFF' : tokens.color.textPrimary,
                      }}
                    >
                      {s}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </Card>
        ) : null}
      </View>
      <StickyCta>
        <Button
          label="Continue"
          onPress={() => {
            booking.set({ delivery: { mode, date, slot } });
            router.push('/customer/book/vehicle-entry');
          }}
        />
      </StickyCta>
    </Screen>
  );
}
