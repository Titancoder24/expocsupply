import React, { useEffect } from 'react';
import { Tabs } from 'expo-router';
import { Home, Receipt, ShoppingCart, User } from 'lucide-react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { useCart } from '@/stores/cart';
import { View, Text } from 'react-native';
import { useAuth } from '@/services/auth/AuthProvider';
import { useRouter } from 'expo-router';

function TabBadge({ count }: { count: number }) {
  const { tokens } = useTheme();
  if (!count) return null;
  return (
    <View
      style={{
        position: 'absolute',
        top: -4,
        right: -10,
        minWidth: 16,
        height: 16,
        paddingHorizontal: 4,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: tokens.color.danger,
      }}
    >
      <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '700' }}>{count}</Text>
    </View>
  );
}

export default function CustomerLayout() {
  const { tokens, setSurface } = useTheme();
  const items = useCart((s) => s.items);
  const { session, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    setSurface('customer');
  }, [setSurface]);

  useEffect(() => {
    if (!loading && !session) router.replace('/auth/login');
  }, [loading, session, router]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tokens.color.primary,
        tabBarInactiveTintColor: tokens.color.textMuted,
        tabBarStyle: {
          backgroundColor: tokens.color.surface,
          borderTopColor: tokens.color.border,
          height: 64,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ color, size }) => <Receipt size={size} color={color} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ color, size }) => (
            <View>
              <ShoppingCart size={size} color={color} strokeWidth={2} />
              <TabBadge count={items.length} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: 'Account',
          tabBarIcon: ({ color, size }) => <User size={size} color={color} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen name="book" options={{ href: null }} />
    </Tabs>
  );
}
