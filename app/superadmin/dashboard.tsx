import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import {
  ChevronRight,
  Palette,
  FileText,
  Image as ImageIcon,
  Flag,
  Bell,
  Globe,
  Bot,
  Settings,
  MapPin,
  Users,
  Activity,
  Sparkles,
} from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/theme/ThemeProvider';

const SECTIONS: Array<{
  key: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
}> = [
  { key: 'cms/theme', label: 'Theme & Branding', description: 'Colors, typography, surface presets', icon: Palette },
  { key: 'cms/content', label: 'Content Editor', description: 'Hero copy, sections, blog', icon: FileText },
  { key: 'cms/media', label: 'Media Library', description: 'Images, illustrations, iconsets', icon: ImageIcon },
  { key: 'cms/routes', label: 'Routes & Pages', description: 'Edit images on every public page', icon: MapPin },
  { key: 'cms/flags', label: 'Feature Flags', description: 'Online payments, demo mode, AI insights', icon: Flag },
  { key: 'cms/templates', label: 'Notification Templates', description: 'SMS, email, push, WhatsApp copy', icon: Bell },
  { key: 'seo/routes', label: 'SEO Metadata', description: 'Title, description, OG, JSON-LD', icon: Globe },
  { key: 'seo/crawlers', label: 'AI Crawler Permissions', description: 'GPTBot, ClaudeBot, Gemini, Perplexity', icon: Bot },
  { key: 'seo/programmatic', label: 'Programmatic SEO/GEO/AEO', description: 'Auto-generate per-city, per-product pages', icon: Sparkles },
  { key: 'admins', label: 'Admin Management', description: 'Invite, revoke, permissions', icon: Users },
  { key: 'audit', label: 'Audit Log', description: 'Every privileged action', icon: Activity },
  { key: 'system', label: 'System Settings', description: 'Maintenance, providers, secrets', icon: Settings },
];

export default function SuperAdminDashboard() {
  const { tokens } = useTheme();
  const router = useRouter();

  return (
    <Screen padding={0}>
      <Header title="Super Admin" showBack={false} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <View
          style={{
            padding: 16,
            borderRadius: 16,
            backgroundColor: tokens.color.primary,
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>Platform Owner</Text>
          <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginTop: 4 }}>
            CMS · SEO · Theming
          </Text>
          <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, marginTop: 6 }}>
            Every brand decision, route, and AI crawler permission lives here.
          </Text>
        </View>
        <Card padding={0}>
          {SECTIONS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Pressable
                key={s.key}
                onPress={() => router.push(`/superadmin/${s.key}` as never)}
                style={{
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderBottomWidth: idx === SECTIONS.length - 1 ? 0 : 1,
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
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={{ fontSize: 15, fontWeight: '700', color: tokens.color.textPrimary }}>
                    {s.label}
                  </Text>
                  <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>{s.description}</Text>
                </View>
                <ChevronRight size={18} color={tokens.color.textMuted} />
              </Pressable>
            );
          })}
        </Card>
      </ScrollView>
    </Screen>
  );
}
