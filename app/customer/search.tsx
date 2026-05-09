import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Search } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Input } from '@/components/ui/Input';
import { ProductImage } from '@/components/catalog/ProductImage';
import { useTheme } from '@/theme/ThemeProvider';
import { supabase } from '@/services/supabase';
import { formatINR } from '@/lib/format';

export default function SearchScreen() {
  const { tokens } = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    let active = true;
    const t = setTimeout(async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }
      const { data } = await supabase
        .from('products')
        .select('id, name, slug, brand, base_price, unit')
        .ilike('name', `%${query}%`)
        .eq('status', 'active')
        .limit(20);
      if (active) setResults(data ?? []);
    }, 300);
    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [query]);

  return (
    <Screen scroll={false}>
      <Header title="Search" />
      <View style={{ padding: 16 }}>
        <Input
          autoFocus
          value={query}
          onChangeText={setQuery}
          placeholder="Search materials, brands…"
          leadingIcon={<Search size={18} color={tokens.color.textMuted} />}
        />
      </View>
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 8 }}
        ListEmptyComponent={
          query ? (
            <Text style={{ color: tokens.color.textMuted, textAlign: 'center', marginTop: 24 }}>
              No results
            </Text>
          ) : null
        }
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push(`/product/${item.slug}` as never)}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingVertical: 8,
              }}
            >
              <ProductImage brand={item.brand} size={48} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: tokens.color.textPrimary }}>
                  {item.name}
                </Text>
                <Text style={{ fontSize: 12, color: tokens.color.textMuted }}>
                  {formatINR(item.base_price)} / {item.unit}
                </Text>
              </View>
            </View>
          </Pressable>
        )}
      />
    </Screen>
  );
}
