import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Clock } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { StepProgress } from '@/components/ui/StepProgress';
import { StickyCta } from '@/components/ui/StickyCta';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { useTheme } from '@/theme/ThemeProvider';
import { useBooking } from '@/stores/booking';

export default function StepVehicleEntry() {
  const { tokens } = useTheme();
  const router = useRouter();
  const b = useBooking();
  const [needed, setNeeded] = useState<'yes' | 'no'>(b.vehicleEntry.needed ? 'yes' : 'no');
  const [vno, setVno] = useState(b.vehicleEntry.vehicleNumber ?? '');
  const [time, setTime] = useState(b.vehicleEntry.entryTime ?? '10:30 AM');
  const [contact, setContact] = useState(b.vehicleEntry.contactPerson ?? '');
  const [phone, setPhone] = useState(b.vehicleEntry.phone ?? '');

  const valid =
    needed === 'no' ||
    (vno.length >= 6 && contact.length > 1 && phone.replace(/\D/g, '').length === 10);

  return (
    <Screen scroll={false} bottomBarHeight={84}>
      <Header title="Vehicle Entry" />
      <StepProgress step={5} total={7} />
      <View style={{ padding: 16, gap: 16 }}>
        <Text
          style={{ fontSize: 15, fontWeight: '700', color: tokens.color.textPrimary, textAlign: 'center' }}
        >
          Need Vehicle Entry Slip?
        </Text>
        <SegmentedControl
          options={[
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
          ]}
          value={needed}
          onChange={setNeeded}
        />
        {needed === 'yes' ? (
          <View style={{ gap: 12 }}>
            <Input
              label="Vehicle Number"
              autoCapitalize="characters"
              value={vno}
              onChangeText={(v) => setVno(v.toUpperCase())}
              placeholder="TN 38 AB 1234"
            />
            <Input
              label="Entry Time (At Site)"
              value={time}
              onChangeText={setTime}
              placeholder="10:30 AM"
              trailingIcon={<Clock size={18} color={tokens.color.textMuted} />}
            />
            <Input
              label="Contact Person (At Gate)"
              value={contact}
              onChangeText={setContact}
              placeholder="Ramesh"
            />
            <Input
              label="Phone"
              keyboardType="number-pad"
              maxLength={10}
              value={phone}
              onChangeText={(t) => setPhone(t.replace(/\D/g, ''))}
              placeholder="9876543210"
            />
          </View>
        ) : null}
      </View>
      <StickyCta>
        <Button
          label="Continue"
          disabled={!valid}
          onPress={() => {
            b.set({
              vehicleEntry:
                needed === 'yes'
                  ? { needed: true, vehicleNumber: vno, entryTime: time, contactPerson: contact, phone }
                  : { needed: false },
            });
            router.push('/customer/book/review');
          }}
        />
      </StickyCta>
    </Screen>
  );
}
