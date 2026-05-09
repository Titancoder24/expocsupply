import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useTheme } from '@/theme/ThemeProvider';

export default function TransporterLayout() {
  const { setSurface } = useTheme();
  useEffect(() => {
    setSurface('transporter');
  }, [setSurface]);
  return <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }} />;
}
