import './global.css';

import { PortalHost } from '@rn-primitives/portal';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaProvider>
      <View className="flex-1 bg-background">
        <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <View className="w-full max-w-sm gap-4 rounded-lg border-hairline border-border bg-card p-6">
            <Text variant="h1" className="text-2xl text-card-foreground">
              React Native Journey
            </Text>
            <Text className="text-muted-foreground" accessibilityLiveRegion="polite">
              Button presses: {count}
            </Text>
            <Button onPress={() => setCount((current) => current + 1)}>
              <Text>Count a press</Text>
            </Button>
          </View>
        </SafeAreaView>
        <StatusBar style="auto" />
        <PortalHost />
      </View>
    </SafeAreaProvider>
  );
}
