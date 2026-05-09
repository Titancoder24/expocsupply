import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/services/auth/AuthProvider';
import { useTheme } from '@/theme/ThemeProvider';

export default function Profile() {
  const { tokens } = useTheme();
  const { profile } = useAuth();
  const [name, setName] = React.useState(profile?.full_name ?? '');
  const [email, setEmail] = React.useState(profile?.email ?? '');
  return (
    <Screen>
      <Header title="My Profile" />
      <View style={{ padding: 16, gap: 12 }}>
        <Card style={{ gap: 12 }}>
          <Input label="Full Name" value={name} onChangeText={setName} placeholder="Your name" />
          <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="you@example.com" />
          <Input label="Phone" value={profile?.phone ?? ''} editable={false} prefix="+91" />
        </Card>
        <Button label="Save Profile" />
      </View>
    </Screen>
  );
}
