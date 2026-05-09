import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';

type Props = { size?: number; tone?: 'default' | 'inverse' };

/** Hex-monogram lockup: a "C" inside a hex frame, then "C-Supply" wordmark. */
export function BrandLockup({ size = 48, tone = 'default' }: Props) {
  const { tokens } = useTheme();
  const fg = tone === 'inverse' ? '#FFFFFF' : tokens.color.primary;
  const accent = tokens.color.accent;
  return (
    <View style={{ alignItems: 'center', gap: 12 }}>
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: tone === 'inverse' ? 'rgba(255,255,255,0.08)' : tokens.color.muted,
          borderWidth: 2,
          borderColor: fg,
        }}
      >
        <Text style={{ color: fg, fontSize: size * 0.42, fontWeight: '800' }}>C</Text>
        <View
          style={{
            position: 'absolute',
            bottom: -2,
            right: -2,
            width: size * 0.32,
            height: size * 0.32,
            borderRadius: size * 0.16,
            backgroundColor: accent,
            borderWidth: 2,
            borderColor: tone === 'inverse' ? '#0F4C81' : '#FFFFFF',
          }}
        />
      </View>
      <View style={{ alignItems: 'center' }}>
        <Text
          style={{
            fontSize: size * 0.35,
            fontWeight: '800',
            letterSpacing: -0.5,
            color: fg,
          }}
        >
          C-<Text style={{ color: accent }}>Supply</Text>
        </Text>
      </View>
    </View>
  );
}

export function BrandWordmark({ tone = 'default', size = 28 }: Props) {
  const { tokens } = useTheme();
  const fg = tone === 'inverse' ? '#FFFFFF' : tokens.color.primary;
  return (
    <Text style={{ fontSize: size, fontWeight: '800', letterSpacing: -0.5, color: fg }}>
      C-<Text style={{ color: tokens.color.accent }}>Supply</Text>
    </Text>
  );
}
