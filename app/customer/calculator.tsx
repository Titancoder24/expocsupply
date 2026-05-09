import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme/ThemeProvider';

const TYPES = ['Residential', 'Commercial', 'Industrial'] as const;

const RATIOS: Record<string, { cement: number; steel: number; sand: number; aggregate: number; bricks: number }> = {
  Residential: { cement: 0.4, steel: 1.2, sand: 0.05, aggregate: 0.06, bricks: 12 },
  Commercial: { cement: 0.5, steel: 1.6, sand: 0.06, aggregate: 0.07, bricks: 14 },
  Industrial: { cement: 0.55, steel: 1.8, sand: 0.07, aggregate: 0.08, bricks: 16 },
};

export default function Calculator() {
  const { tokens } = useTheme();
  const [area, setArea] = useState('1000');
  const [type, setType] = useState<typeof TYPES[number]>('Residential');

  const result = useMemo(() => {
    const a = parseFloat(area || '0');
    const r = RATIOS[type];
    return {
      cementBags: Math.round(a * r.cement),
      steelKg: Math.round(a * r.steel),
      sandCuM: (a * r.sand).toFixed(1),
      aggregateCuM: (a * r.aggregate).toFixed(1),
      bricks: Math.round(a * r.bricks),
    };
  }, [area, type]);

  return (
    <Screen>
      <Header title="Material Calculator" />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <Card style={{ gap: 12 }}>
          <Input
            label="Construction Area (sq ft)"
            keyboardType="number-pad"
            value={area}
            onChangeText={(v) => setArea(v.replace(/\D/g, ''))}
            placeholder="1000"
          />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {TYPES.map((t) => {
              const active = t === type;
              return (
                <Pressable
                  key={t}
                  onPress={() => setType(t)}
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    alignItems: 'center',
                    borderRadius: 8,
                    backgroundColor: active ? tokens.color.primary : tokens.color.muted,
                  }}
                >
                  <Text
                    style={{
                      color: active ? '#FFFFFF' : tokens.color.textPrimary,
                      fontWeight: '700',
                      fontSize: 13,
                    }}
                  >
                    {t}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Card>

        <Card>
          <Text style={{ fontSize: 16, fontWeight: '700', color: tokens.color.textPrimary, marginBottom: 8 }}>
            Estimated Bill of Materials
          </Text>
          {[
            { label: 'Cement', value: `${result.cementBags} bags` },
            { label: 'Steel', value: `${result.steelKg} kg` },
            { label: 'Sand', value: `${result.sandCuM} cu m` },
            { label: 'Aggregate', value: `${result.aggregateCuM} cu m` },
            { label: 'Bricks', value: `${result.bricks} pcs` },
          ].map((row) => (
            <View
              key={row.label}
              style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 }}
            >
              <Text style={{ fontSize: 14, color: tokens.color.textSecondary }}>{row.label}</Text>
              <Text style={{ fontSize: 14, fontWeight: '700', color: tokens.color.textPrimary }}>
                {row.value}
              </Text>
            </View>
          ))}
        </Card>
        <Button label="Add suggested items to cart" />
      </ScrollView>
    </Screen>
  );
}
