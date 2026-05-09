import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { StepProgress } from '@/components/ui/StepProgress';
import { StickyCta } from '@/components/ui/StickyCta';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { useTheme } from '@/theme/ThemeProvider';
import { useBooking } from '@/stores/booking';

const GST_RE = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

export default function StepGst() {
  const { tokens } = useTheme();
  const router = useRouter();
  const booking = useBooking();
  const [hasGst, setHasGst] = useState<'yes' | 'no'>(booking.gst.hasGst ? 'yes' : 'no');
  const [gst, setGst] = useState(booking.gst.gstNumber ?? '');
  const [bizName, setBizName] = useState(booking.gst.businessName ?? '');
  const [name, setName] = useState(booking.gst.fullName ?? '');

  const valid = hasGst === 'yes' ? GST_RE.test(gst) && bizName.length > 1 : name.length > 1;

  return (
    <Screen scroll={false} bottomBarHeight={84}>
      <Header title="GST Details" />
      <StepProgress step={2} total={7} />
      <View style={{ padding: 16, gap: 16 }}>
        <Text
          style={{ fontSize: 15, fontWeight: '700', color: tokens.color.textPrimary, textAlign: 'center' }}
        >
          Do you have GST?
        </Text>
        <SegmentedControl
          options={[
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
          ]}
          value={hasGst}
          onChange={setHasGst}
        />

        {hasGst === 'yes' ? (
          <View style={{ gap: 12 }}>
            <Input
              label="GST Number"
              autoCapitalize="characters"
              value={gst}
              maxLength={15}
              onChangeText={(v) => setGst(v.toUpperCase())}
              placeholder="33ABCDE1234F1Z5"
              trailingIcon={GST_RE.test(gst) ? <Check size={18} color={tokens.color.success} /> : null}
            />
            <Input
              label="Business Name"
              value={bizName}
              onChangeText={setBizName}
              placeholder="ABC Constructions"
            />
          </View>
        ) : (
          <Input label="Full Name" value={name} onChangeText={setName} placeholder="Your name" />
        )}
      </View>
      <StickyCta>
        <Button
          label="Continue"
          disabled={!valid}
          onPress={() => {
            booking.set({
              gst:
                hasGst === 'yes'
                  ? { hasGst: true, gstNumber: gst, businessName: bizName }
                  : { hasGst: false, fullName: name },
            });
            router.push('/customer/book/material');
          }}
        />
      </StickyCta>
    </Screen>
  );
}
