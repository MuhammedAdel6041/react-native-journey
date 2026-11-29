import './global.css';

import { PortalHost } from '@rn-primitives/portal';
import { useFonts } from 'expo-font';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { ImageBackground, useColorScheme } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import StartGameScreen from './screens/StartGameScreen';
import { useState } from 'react';
import GameScreen from './screens/GameScreen';

export default function App() {
  const [userNumber, setUserNumber] = useState<number | null>(null);
  function pickNumberHandler(pickedNumber: number) {
    setUserNumber(pickedNumber);
  }
  function restartGameHandler() {
    setUserNumber(null);
  }

  let screen = <StartGameScreen onPickNumber={pickNumberHandler} />;

  if (userNumber) {
    screen = <GameScreen userNumber={userNumber} onRestart={restartGameHandler} />;
  }

  const isDark = useColorScheme() === 'dark';
  const colors = isDark
    ? (['#203e32c9', '#101b18f5', '#132820c9'] as const)
    : (['#cceee0c9', '#eef6f2f5', '#e0efe7d9'] as const);
  const [fontsLoaded, fontError] = useFonts({
    OpenSansRegular: require('./assets/fonts/OpenSans-Regular.ttf'),
    OpenSansBold: require('./assets/fonts/OpenSans-Bold.ttf'),
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <ImageBackground
        source={require('./assets/fern-background.jpg')}
        resizeMode="cover"
        style={{ flex: 1, backgroundColor: isDark ? '#101b18' : '#eef6f2' }}
      >
        <LinearGradient
          colors={colors}
          locations={[0, 0.58, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0.85, y: 1 }}
          style={{ flex: 1 }}
        >
          <SafeAreaView style={{ flex: 1 }}>
           {screen}
          </SafeAreaView>
          <StatusBar style="auto" />
          <PortalHost />
        </LinearGradient>
      </ImageBackground>
    </SafeAreaProvider>
  );
}
