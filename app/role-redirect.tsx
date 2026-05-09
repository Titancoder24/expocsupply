import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/services/auth/AuthProvider';
import { useTheme } from '@/theme/ThemeProvider';

export default function RoleRedirect() {
  const router = useRouter();
  const { profile, loading } = useAuth();
  const { tokens } = useTheme();

  useEffect(() => {
    if (loading) return;
    const role = profile?.role ?? 'customer';
    switch (role) {
      case 'vendor':
        router.replace('/vendor/dashboard');
        break;
      case 'transporter':
        router.replace('/transporter/dashboard');
        break;
      case 'admin':
        router.replace('/admin/dashboard');
        break;
      case 'super_admin':
        router.replace('/superadmin/dashboard');
        break;
      default:
        router.replace('/customer/home');
    }
  }, [profile, loading, router]);

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: tokens.color.background }}>
      <ActivityIndicator color={tokens.color.primary} />
    </View>
  );
}
