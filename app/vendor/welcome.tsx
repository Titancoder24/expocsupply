import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronDown, Languages } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { BrandLockup } from '@/components/ui/Brand';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/theme/ThemeProvider';

const LANGS = ['English', 'हिन्दी', 'తెలుగు', 'தமிழ்'];

export default function VendorWelcome() {
  const { tokens } = useTheme();
  const router = useRouter();
  const [lang, setLang] = useState('English');
  const [langOpen, setLangOpen] = useState(false);

  return (
    <Screen scroll={false}>
      <View style={{ flex: 1, padding: 24, justifyContent: 'space-between' }}>
        <View style={{ alignItems: 'center', paddingTop: 64, gap: 24 }}>
          <BrandLockup size={88} />
          <View style={{ alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 22, fontWeight: '800', color: tokens.color.textPrimary }}>
              Join as Vendor
            </Text>
            <Text style={{ fontSize: 14, color: tokens.color.textSecondary, textAlign: 'center' }}>
              Grow your business with C-Supply.
            </Text>
          </View>

          <Pressable onPress={() => setLangOpen((o) => !o)} style={{ width: '100%' }}>
            <Card padding={14} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Languages size={18} color={tokens.color.primary} />
              <Text style={{ flex: 1, fontSize: 14, fontWeight: '600', color: tokens.color.textPrimary }}>
                {lang}
              </Text>
              <ChevronDown size={18} color={tokens.color.textMuted} />
            </Card>
          </Pressable>
          {langOpen ? (
            <Card padding={0} style={{ width: '100%' }}>
              {LANGS.map((l, idx) => (
                <Pressable
                  key={l}
                  onPress={() => {
                    setLang(l);
                    setLangOpen(false);
                  }}
                  style={{
                    paddingVertical: 12,
                    paddingHorizontal: 16,
                    borderBottomWidth: idx === LANGS.length - 1 ? 0 : 1,
                    borderBottomColor: tokens.color.border,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      color: l === lang ? tokens.color.primary : tokens.color.textPrimary,
                      fontWeight: l === lang ? '700' : '500',
                    }}
                  >
                    {l}
                  </Text>
                </Pressable>
              ))}
            </Card>
          ) : null}
        </View>

        <View style={{ gap: 12 }}>
          <Button label="Login" onPress={() => router.push('/auth/login')} />
          <Button
            label="New Registration"
            variant="secondary"
            onPress={() => router.push('/vendor/onboarding/1')}
          />
          <Text
            style={{
              textAlign: 'center',
              color: tokens.color.textMuted,
              fontSize: 12,
              marginTop: 4,
            }}
          >
            Save Draft anytime · Voice Help · WhatsApp Support
          </Text>
        </View>
      </View>
    </Screen>
  );
}
