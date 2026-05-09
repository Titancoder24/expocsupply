import React from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, ScrollView, Pressable, useWindowDimensions } from 'react-native';
import { Camera, Check, Phone, Pin, Plus, Upload, Wallet } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { StepProgress } from '@/components/ui/StepProgress';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { RadioCard } from '@/components/ui/RadioCard';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { StickyCta } from '@/components/ui/StickyCta';
import { CategoryTile } from '@/components/ui/CategoryIcon';
import { useTheme } from '@/theme/ThemeProvider';
import { useVendorOnboarding } from '@/features/vendor/onboarding-store';

const TOTAL = 15;

const TITLES = [
  'Welcome',
  'Mobile Registration',
  'Business Type',
  'Vendor Details',
  'Vendor Verification',
  'Product Categories',
  'Upload Products',
  'Stock Setup',
  'MOQ + Sizes Setup',
  'Delivery Time Slots',
  'Vehicle Types',
  'Delivery Charges',
  'Delivery Radius',
  'Final Review',
  'Submitted',
];

export default function VendorOnboardingStep() {
  const { tokens } = useTheme();
  const router = useRouter();
  const { step } = useLocalSearchParams<{ step: string }>();
  const n = Math.max(1, Math.min(TOTAL, parseInt(step ?? '1', 10) || 1));
  const v = useVendorOnboarding();

  const next = () => router.push(`/vendor/onboarding/${n + 1}` as never);
  const prev = () => (n > 1 ? router.push(`/vendor/onboarding/${n - 1}` as never) : router.back());

  return (
    <Screen scroll={false} bottomBarHeight={84}>
      <Header title={TITLES[n - 1]} onBack={prev} />
      <StepProgress step={n} total={TOTAL} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 120 }}>
        {n === 1 ? <Step1 /> : null}
        {n === 2 ? <Step2 /> : null}
        {n === 3 ? <Step3 /> : null}
        {n === 4 ? <Step4 /> : null}
        {n === 5 ? <Step5 /> : null}
        {n === 6 ? <Step6 /> : null}
        {n === 7 ? <Step7 /> : null}
        {n === 8 ? <Step8 /> : null}
        {n === 9 ? <Step9 /> : null}
        {n === 10 ? <Step10 /> : null}
        {n === 11 ? <Step11 /> : null}
        {n === 12 ? <Step12 /> : null}
        {n === 13 ? <Step13 /> : null}
        {n === 14 ? <Step14 /> : null}
        {n === 15 ? <Step15 /> : null}
      </ScrollView>
      <StickyCta>
        {n === 15 ? (
          <Button label="Go to Dashboard" onPress={() => router.replace('/vendor/dashboard')} />
        ) : n === 14 ? (
          <Button label="Submit" onPress={next} />
        ) : (
          <Button label={n === 5 ? 'Submit for Verification' : 'Continue'} onPress={next} />
        )}
      </StickyCta>
    </Screen>
  );
}

/* ---------- Steps ---------- */

function Step1() {
  return (
    <View>
      <Text style={{ fontSize: 14, color: '#475569' }}>
        Begin your vendor registration. Save Draft anytime is enabled — your progress will resume.
      </Text>
    </View>
  );
}

function Step2() {
  const v = useVendorOnboarding();
  const [phone, setPhone] = React.useState(v.phone.replace('+91', ''));
  return (
    <View style={{ gap: 12 }}>
      <Text style={{ fontSize: 14, color: '#475569' }}>Enter your mobile number — we&apos;ll send an OTP.</Text>
      <Input
        label="Mobile Number"
        prefix="+91"
        keyboardType="number-pad"
        maxLength={10}
        value={phone}
        onChangeText={(t) => {
          const d = t.replace(/\D/g, '');
          setPhone(d);
          v.set({ phone: `+91${d}` });
        }}
        placeholder="98765 43210"
        leadingIcon={<Phone size={18} color="#64748B" />}
      />
      <Text style={{ fontSize: 12, color: '#64748B' }}>
        OTP and 4-digit passcode setup happen on the next screen in production.
      </Text>
    </View>
  );
}

function Step3() {
  const v = useVendorOnboarding();
  return (
    <View style={{ gap: 12 }}>
      <RadioCard
        title="GST Vendor"
        subtitle="I have a GST Number"
        selected={v.businessType === 'gst'}
        onPress={() => v.set({ businessType: 'gst' })}
      />
      <RadioCard
        title="Non-GST Vendor"
        subtitle="No GST"
        selected={v.businessType === 'non_gst'}
        onPress={() => v.set({ businessType: 'non_gst' })}
      />
      <RadioCard
        title="Individual Supplier"
        subtitle="Personal supply"
        selected={v.businessType === 'individual'}
        onPress={() => v.set({ businessType: 'individual' })}
      />
    </View>
  );
}

function Step4() {
  const v = useVendorOnboarding();
  return (
    <View style={{ gap: 12 }}>
      <Input label="Shop / Business Name" value={v.shopName} onChangeText={(t) => v.set({ shopName: t })} placeholder="Sri Balaji Building Materials" />
      <Input label="Owner Name" value={v.ownerName} onChangeText={(t) => v.set({ ownerName: t })} placeholder="Ramesh Kumar" />
      <Input label="Address" multiline numberOfLines={3} value={v.address} onChangeText={(t) => v.set({ address: t })} placeholder="12-1-98, Main Road, Kukatpally, Hyderabad" />
      <Input label="Location Pin" placeholder="Tap to drop pin on map" trailingIcon={<Pin size={18} color="#1F7A3C" />} />
      <Input label="Pickup Landmark (Optional)" value={v.landmark ?? ''} onChangeText={(t) => v.set({ landmark: t })} placeholder="Opp. Sai Temple" />
    </View>
  );
}

function Step5() {
  const v = useVendorOnboarding();
  const Row = ({ label, optional }: { label: string; optional?: boolean }) => (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        paddingHorizontal: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
      }}
    >
      <Text style={{ fontSize: 14, fontWeight: '600', color: '#0F1A14' }}>
        {label} {optional ? <Text style={{ color: '#64748B', fontWeight: '400' }}>(Optional)</Text> : null}
      </Text>
      <Pressable
        style={{
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: '#1F7A3C',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <Text style={{ color: '#1F7A3C', fontWeight: '700', fontSize: 13 }}>Upload</Text>
        <Upload size={14} color="#1F7A3C" />
      </Pressable>
    </View>
  );
  return (
    <View style={{ gap: 12 }}>
      <Text style={{ fontSize: 14, fontWeight: '700', color: '#0F1A14' }}>Upload Documents</Text>
      <Row label="GST Certificate" optional />
      <Row label="ID Proof (Aadhaar / PAN)" />
      <Row label="Selfie Photo" />
      <Text style={{ fontSize: 14, fontWeight: '700', color: '#0F1A14', marginTop: 8 }}>Bank Details</Text>
      <Input label="Account Number" value={v.bankAccount ?? ''} onChangeText={(t) => v.set({ bankAccount: t })} placeholder="1234 5678 9012" />
      <Input label="IFSC Code" autoCapitalize="characters" value={v.bankIfsc ?? ''} onChangeText={(t) => v.set({ bankIfsc: t.toUpperCase() })} placeholder="SBIN0001234" />
    </View>
  );
}

function Step6() {
  const v = useVendorOnboarding();
  const cats = [
    { slug: 'cement', label: 'Cement n-Sand' },
    { slug: 'bricks', label: 'Bricks' },
    { slug: 'steel', label: 'Steel' },
    { slug: 'metal', label: 'Metal' },
    { slug: 'aggregate', label: 'Aggregates' },
    { slug: 'tiles', label: 'Tiles' },
    { slug: 'plumbing', label: 'Plumbing' },
    { slug: 'electrical', label: 'Electrical' },
  ];
  const toggle = (slug: string) => {
    const cur = v.categories.includes(slug)
      ? v.categories.filter((c) => c !== slug)
      : [...v.categories, slug];
    v.set({ categories: cur });
  };
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
      {cats.map((c) => {
        const active = v.categories.includes(c.slug);
        return (
          <Pressable key={c.slug} style={{ width: '47%' }} onPress={() => toggle(c.slug)}>
            <View
              style={{
                borderColor: active ? '#1F7A3C' : '#E2E8F0',
                borderWidth: active ? 1.5 : 1,
                borderRadius: 12,
                backgroundColor: active ? '#E8F5EC' : '#FFFFFF',
              }}
            >
              <CategoryTile slug={c.slug} label={c.label} />
              {active ? (
                <View
                  style={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    width: 22,
                    height: 22,
                    borderRadius: 11,
                    backgroundColor: '#1F7A3C',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Check size={14} color="#FFFFFF" />
                </View>
              ) : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

function Step7() {
  const v = useVendorOnboarding();
  const [name, setName] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [unit, setUnit] = React.useState('Bag');
  return (
    <View style={{ gap: 12 }}>
      <Input label="Product Name" value={name} onChangeText={setName} placeholder="OPC 53 Grade Cement" />
      <Card padding={20} style={{ alignItems: 'center', gap: 12, borderStyle: 'dashed' as never }}>
        <Camera size={28} color="#64748B" />
        <Text style={{ color: '#64748B', fontSize: 13 }}>Add Product Photo</Text>
      </Card>
      <Input label="Price (₹)" keyboardType="number-pad" value={price} onChangeText={setPrice} placeholder="420" />
      <Input label="Unit" value={unit} onChangeText={setUnit} placeholder="Bag" />
      <Button
        label="Add Product"
        variant="secondary"
        leadingIcon={<Plus size={18} color="#1F7A3C" />}
        onPress={() => {
          if (!name || !price) return;
          v.set({ products: [...v.products, { name, price: parseFloat(price), unit }] });
          setName('');
          setPrice('');
        }}
      />
      {v.products.length ? (
        <Card>
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#0F1A14', marginBottom: 8 }}>
            Added Products ({v.products.length})
          </Text>
          {v.products.map((p, i) => (
            <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 }}>
              <Text style={{ fontSize: 13, color: '#0F1A14' }}>{p.name}</Text>
              <Text style={{ fontSize: 13, fontWeight: '700' }}>
                ₹{p.price} / {p.unit}
              </Text>
            </View>
          ))}
        </Card>
      ) : null}
    </View>
  );
}

function Step8() {
  const v = useVendorOnboarding();
  const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <Pressable
      onPress={() => onChange(!value)}
      style={{
        width: 44,
        height: 26,
        borderRadius: 13,
        backgroundColor: value ? '#1F7A3C' : '#CBD5E1',
        justifyContent: 'center',
        paddingHorizontal: 2,
      }}
    >
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 11,
          backgroundColor: '#FFFFFF',
          alignSelf: value ? 'flex-end' : 'flex-start',
        }}
      />
    </Pressable>
  );
  return (
    <View style={{ gap: 12 }}>
      <Input
        label="Total Stock Available"
        keyboardType="number-pad"
        value={v.totalStock?.toString() ?? ''}
        onChangeText={(t) => v.set({ totalStock: parseInt(t || '0', 10) })}
        placeholder="500"
      />
      <Card style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ fontSize: 14, fontWeight: '600' }}>Low Stock Alert</Text>
        <Toggle value={v.lowStockEnabled} onChange={(x) => v.set({ lowStockEnabled: x })} />
      </Card>
      {v.lowStockEnabled ? (
        <Input
          label="When stock goes below"
          keyboardType="number-pad"
          value={v.lowStockThreshold?.toString() ?? ''}
          onChangeText={(t) => v.set({ lowStockThreshold: parseInt(t || '0', 10) })}
          placeholder="50"
        />
      ) : null}
      <Card style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ fontSize: 14, fontWeight: '600' }}>Auto Hide Out of Stock</Text>
        <Toggle value={v.autoHideOos} onChange={(x) => v.set({ autoHideOos: x })} />
      </Card>
    </View>
  );
}

function Step9() {
  const rows = [
    { product: 'Sand', size: 'River', moq: '1', unit: 'Ton' },
    { product: 'Bricks', size: '9 inch', moq: '500', unit: 'Pieces' },
    { product: 'Cement', size: 'OPC 53', moq: '20', unit: 'Bags' },
  ];
  return (
    <View style={{ gap: 12 }}>
      <View
        style={{
          flexDirection: 'row',
          paddingHorizontal: 16,
          paddingVertical: 8,
          backgroundColor: '#F8FAFC',
          borderRadius: 8,
        }}
      >
        <Text style={{ flex: 0.24, fontSize: 12, fontWeight: '600', color: '#64748B' }}>Product</Text>
        <Text style={{ flex: 0.30, fontSize: 12, fontWeight: '600', color: '#64748B' }}>Size / Type</Text>
        <Text style={{ flex: 0.18, fontSize: 12, fontWeight: '600', color: '#64748B' }}>MOQ</Text>
        <Text style={{ flex: 0.28, fontSize: 12, fontWeight: '600', color: '#64748B' }}>Unit</Text>
      </View>
      {rows.map((r, i) => (
        <View
          key={i}
          style={{
            flexDirection: 'row',
            paddingVertical: 12,
            paddingHorizontal: 16,
            borderBottomWidth: 1,
            borderBottomColor: '#E2E8F0',
          }}
        >
          <Text style={{ flex: 0.24, fontSize: 14 }}>{r.product}</Text>
          <Text style={{ flex: 0.30, fontSize: 14 }}>{r.size}</Text>
          <Text style={{ flex: 0.18, fontSize: 14 }}>{r.moq}</Text>
          <Text style={{ flex: 0.28, fontSize: 14 }}>{r.unit}</Text>
        </View>
      ))}
      <Button label="+ Add More Row" variant="ghost" />
    </View>
  );
}

function Step10() {
  const v = useVendorOnboarding();
  const slots = [
    { label: 'Morning', sub: '6 AM – 12 PM' },
    { label: 'Afternoon', sub: '12 PM – 5 PM' },
    { label: 'Night', sub: '5 PM – 10 PM' },
  ];
  const toggle = (l: string) =>
    v.set({ slots: v.slots.includes(l) ? v.slots.filter((s) => s !== l) : [...v.slots, l] });
  return (
    <View style={{ gap: 12 }}>
      {slots.map((s) => (
        <RadioCard
          key={s.label}
          title={s.label}
          subtitle={s.sub}
          selected={v.slots.includes(s.label)}
          onPress={() => toggle(s.label)}
        />
      ))}
    </View>
  );
}

function Step11() {
  const v = useVendorOnboarding();
  const groups: Array<{ heading: string; items: string[] }> = [
    { heading: 'Light Vehicles', items: ['3 Wheeler (300 kg)', 'Mini Pickup (1 Ton)', '4 Wheeler (2 Ton)', '5 Ton Truck'] },
    { heading: 'Medium Vehicles', items: ['6 Wheeler (6 to 13 Ton)'] },
    { heading: 'Heavy Vehicles', items: ['10 Tyre Truck', '14 Tyre Truck'] },
  ];
  const toggle = (label: string) =>
    v.set({
      vehicleTypes: v.vehicleTypes.includes(label)
        ? v.vehicleTypes.filter((x) => x !== label)
        : [...v.vehicleTypes, label],
    });
  return (
    <View style={{ gap: 12 }}>
      {groups.map((g) => (
        <View key={g.heading} style={{ gap: 8 }}>
          <Text style={{ fontSize: 13, fontWeight: '700', color: '#0F1A14' }}>{g.heading}</Text>
          {g.items.map((label) => {
            const checked = v.vehicleTypes.includes(label);
            return (
              <Pressable
                key={label}
                onPress={() => toggle(label)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: checked ? '#1F7A3C' : '#E2E8F0',
                  backgroundColor: checked ? '#E8F5EC' : '#FFFFFF',
                }}
              >
                <Text style={{ fontSize: 14, fontWeight: '600' }}>{label}</Text>
                <View
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 4,
                    borderWidth: checked ? 0 : 1.5,
                    borderColor: '#CBD5E1',
                    backgroundColor: checked ? '#1F7A3C' : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {checked ? <Check size={14} color="#FFFFFF" /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

function Step12() {
  const v = useVendorOnboarding();
  const rows = [
    ['3 Wheeler (300 kg)', 15],
    ['Mini Pickup (1 Ton)', 20],
    ['4 Wheeler (2 Ton)', 25],
    ['5 Ton Truck', 30],
    ['6 Wheeler', 40],
    ['10 Tyre Truck', 45],
    ['14 Tyre Truck', 50],
  ] as const;
  return (
    <View style={{ gap: 12 }}>
      <SegmentedControl
        options={[
          { label: 'Free Delivery', value: 'free' },
          { label: 'Paid Delivery', value: 'paid' },
        ]}
        value={v.charges.mode}
        onChange={(m) => v.set({ charges: { ...v.charges, mode: m as 'free' | 'paid' } })}
      />
      {v.charges.mode === 'paid' ? (
        <>
          <Card style={{ gap: 8 }}>
            <Text style={{ fontSize: 12, color: '#64748B' }}>Admin Rates (Reference)</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 13 }}>Base Price (₹)</Text>
              <Text style={{ fontSize: 13, fontWeight: '700' }}>200</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 13 }}>Price per KM (₹)</Text>
              <Text style={{ fontSize: 13, fontWeight: '700' }}>25</Text>
            </View>
          </Card>
          <Text style={{ fontSize: 14, fontWeight: '700', marginTop: 4 }}>Vehicle Wise Pricing (₹/km)</Text>
          {rows.map(([label, price]) => (
            <View
              key={label}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 12,
                paddingVertical: 10,
                borderBottomWidth: 1,
                borderBottomColor: '#E2E8F0',
              }}
            >
              <Text style={{ fontSize: 14 }}>{label}</Text>
              <Text style={{ fontSize: 14, fontWeight: '700' }}>₹{price} /km</Text>
            </View>
          ))}
        </>
      ) : (
        <Text style={{ fontSize: 13, color: '#64748B' }}>
          Free Delivery selected — buyers won&apos;t see a delivery charge.
        </Text>
      )}
    </View>
  );
}

function Step13() {
  const v = useVendorOnboarding();
  const { width } = useWindowDimensions();
  const w = Math.min(width - 32, 360);
  const pct = ((v.radiusKm - 1) / 49) * 100;
  return (
    <View style={{ gap: 16, alignItems: 'center' }}>
      <Text style={{ fontSize: 32, fontWeight: '800', color: '#0F1A14' }}>{v.radiusKm} KM</Text>
      <View style={{ width: w, height: 24, justifyContent: 'center' }}>
        <View
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            height: 4,
            borderRadius: 2,
            backgroundColor: '#E2E8F0',
          }}
        />
        <View
          style={{
            position: 'absolute',
            left: 0,
            width: `${pct}%`,
            height: 4,
            borderRadius: 2,
            backgroundColor: '#1F7A3C',
          }}
        />
        <View
          style={{
            position: 'absolute',
            left: `${pct}%`,
            width: 24,
            height: 24,
            borderRadius: 12,
            backgroundColor: '#FFFFFF',
            borderWidth: 2,
            borderColor: '#1F7A3C',
            transform: [{ translateX: -12 }],
          }}
        />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: w }}>
        <Text style={{ color: '#64748B', fontSize: 12 }}>1 KM</Text>
        <Text style={{ color: '#64748B', fontSize: 12 }}>50 KM</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
        <Button
          label="-5 km"
          variant="ghost"
          fullWidth={false}
          onPress={() => v.set({ radiusKm: Math.max(1, v.radiusKm - 5) })}
        />
        <Button
          label="+5 km"
          variant="ghost"
          fullWidth={false}
          onPress={() => v.set({ radiusKm: Math.min(50, v.radiusKm + 5) })}
        />
      </View>
      <Card style={{ width: '100%', minHeight: 200, alignItems: 'center', justifyContent: 'center' }}>
        <Pin size={32} color="#1F7A3C" />
        <Text style={{ fontSize: 13, color: '#64748B', marginTop: 8 }}>Map preview ({v.radiusKm} km)</Text>
      </Card>
    </View>
  );
}

function Step14() {
  const v = useVendorOnboarding();
  const router = useRouter();
  const rows = [
    { label: 'Vendor Info', value: `${v.shopName || '—'} · ${v.ownerName || '—'}`, jumpTo: 4 },
    { label: 'Products', value: `${v.products.length} added`, jumpTo: 7 },
    { label: 'Stock', value: v.totalStock ? `${v.totalStock}` : '—', jumpTo: 8 },
    { label: 'Time Slots', value: v.slots.join(', ') || '—', jumpTo: 10 },
    { label: 'Vehicles', value: `${v.vehicleTypes.length} selected`, jumpTo: 11 },
    { label: 'Delivery', value: v.charges.mode === 'paid' ? 'Paid' : 'Free', jumpTo: 12 },
    { label: 'Radius', value: `${v.radiusKm} KM`, jumpTo: 13 },
  ];
  return (
    <View style={{ gap: 10 }}>
      {rows.map((r) => (
        <Card key={r.label} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#0F1A14' }}>{r.label}</Text>
            <Text style={{ fontSize: 13, color: '#64748B' }}>{r.value}</Text>
          </View>
          <Pressable onPress={() => router.push(`/vendor/onboarding/${r.jumpTo}` as never)}>
            <Text style={{ color: '#1F7A3C', fontWeight: '700' }}>Edit</Text>
          </Pressable>
        </Card>
      ))}
    </View>
  );
}

function Step15() {
  return (
    <View style={{ alignItems: 'center', gap: 16 }}>
      <View
        style={{
          width: 96,
          height: 96,
          borderRadius: 48,
          backgroundColor: '#E8F5EC',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Check size={48} color="#1F7A3C" strokeWidth={3} />
      </View>
      <Text style={{ fontSize: 22, fontWeight: '800', color: '#0F1A14', textAlign: 'center' }}>
        Registration Submitted!
      </Text>
      <Text style={{ fontSize: 14, color: '#64748B', textAlign: 'center' }}>
        We will verify your details and notify you within 24 hours.
      </Text>
      <Card style={{ width: '100%', backgroundColor: '#E8F5EC', borderColor: '#A6D7B4' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Wallet size={20} color="#1F7A3C" />
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#1F7A3C' }}>Verification in Progress</Text>
        </View>
      </Card>
    </View>
  );
}
