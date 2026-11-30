import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { getGameLayout } from '@/lib/game-layout';
import { Check, Play, RotateCcw } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  useColorScheme,
  useWindowDimensions,
  View,
  type TextInput,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function StartGameScreen({ onPickNumber }: { onPickNumber: (number: number) => void }) {
  const isDark = useColorScheme() === 'dark';
  const layout = getGameLayout(useWindowDimensions());
  const { top } = useSafeAreaInsets();
  const scrollViewRef = useRef<ScrollView>(null);
  const inputRef = useRef<TextInput>(null);
  const iconColor = isDark ? '#022c22' : '#ffffff';
  const resetIconColor = isDark ? '#6ee7b7' : '#065f46';
  const [number, setNumber] = useState('');
  const [showInvalidNumber, setShowInvalidNumber] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'ios') return;

    const subscription = Keyboard.addListener('keyboardDidShow', () => {
      const input = inputRef.current;
      if (input?.isFocused()) {
        scrollViewRef.current?.scrollResponderScrollNativeHandleToKeyboard(input, 12, true);
      }
    });

    return () => subscription.remove();
  }, []);

  function handleInputNumber(text: string) {
    setNumber(text);
  }
  function resetInputNumber() {
    setNumber('');
  }
  function dismissInvalidNumber() {
    setShowInvalidNumber(false);
    resetInputNumber();
  }
  function handleStartGame() {
    const chosenNumber = parseInt(number, 10);
    Keyboard.dismiss();
    if (isNaN(chosenNumber) || chosenNumber < 1 || chosenNumber > 99) {
      setShowInvalidNumber(true);
      return;
    }
    onPickNumber(chosenNumber);
    console.log('Starting game...');
  }
 
  return (
    <KeyboardAvoidingView
      className="flex-1"
      enabled={Platform.OS === 'ios'}
      behavior="padding"
      keyboardVerticalOffset={top}
    >
      <ScrollView
        ref={scrollViewRef}
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        keyboardShouldPersistTaps="handled"
      >
        <View className="grow justify-center" style={layout.contentPadding}>
          <View className={`mx-auto w-full ${layout.panelClass} ${layout.sectionClass}`}>
            <View className={`items-center gap-3 ${layout.columnClass}`}>
              <View
                aria-hidden
                className={`mb-2 ${layout.badgeClass} items-center justify-center rounded-full border border-emerald-200 bg-emerald-100/60 dark:border-emerald-900 dark:bg-emerald-950`}
              >
                <View className="absolute right-1 top-5 h-3 w-3 rounded-full bg-emerald-400 dark:bg-emerald-500" />
                <View className="absolute bottom-5 left-1 h-2 w-2 rounded-full bg-emerald-300 dark:bg-emerald-700" />
                <View className={`${layout.tileClass} -rotate-12 items-center justify-center rounded-3xl bg-emerald-800 dark:bg-emerald-300`}>
                  <Text className="text-5xl font-open-sans-bold leading-none text-white dark:text-emerald-950" allowFontScaling={false}>
                    ?
                  </Text>
                </View>
              </View>
              <Text variant="h1" className="text-center text-[#112a22] dark:text-[#edf9f2]">
                Guess the Number
              </Text>
              <Text className="text-center leading-6 text-[#456258] dark:text-[#aac4b8]">
                Choose a number to start the game.
              </Text>
            </View>

            <View className={`gap-5 rounded-3xl border border-[#d6e5dd] bg-white ${layout.cardPaddingClass} dark:border-[#30483d] dark:bg-[#192923] ${layout.columnClass}`}>
              <View className="gap-2">
                <Text className="text-sm font-open-sans-bold text-[#112a22] dark:text-[#edf9f2]">
                  Your number
                </Text>
                <Input
                  ref={inputRef}
                  accessibilityLabel="Your number"
                  disableFullscreenUI={Platform.OS === 'android' ? true : undefined}
                  underlineColorAndroid={Platform.OS === 'android' ? 'transparent' : undefined}
                  maxLength={2}
                  keyboardType="numeric"
                  textContentType="none"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={number}
                  placeholder="e.g. 42"
                  onChangeText={handleInputNumber}
                  onSubmitEditing={handleStartGame}
                  className="h-auto min-h-16 rounded-xl border-[#9db9ab] bg-[#f5faf7] px-4 py-3 text-2xl font-open-sans-bold leading-8 text-[#112a22] shadow-none placeholder:text-[#526e62] focus:border-emerald-700 focus-visible:border-emerald-700 focus-visible:ring-emerald-700/40 android:align-middle sm:h-auto md:text-2xl dark:border-[#527366] dark:bg-[#111e19] dark:text-[#edf9f2] dark:placeholder:text-[#aac4b8] dark:focus:border-emerald-300 dark:focus-visible:border-emerald-300 dark:focus-visible:ring-emerald-300/40"
                />
              </View>

              <View className="gap-2">
                <Button
                  className="h-auto min-h-14 rounded-xl bg-emerald-800 py-3 active:bg-emerald-900 sm:h-auto web:hover:bg-emerald-900 dark:bg-emerald-300 dark:active:bg-emerald-400 dark:web:hover:bg-emerald-400"
                  onPress={handleStartGame}
                >
                  <Icon as={Play} aria-hidden color={iconColor} size={20} />
                  <Text className="shrink text-center text-base font-open-sans-bold text-white dark:text-emerald-950">
                    Start Game
                  </Text>
                </Button>
                <Button
                  variant="ghost"
                  className="h-auto min-h-12 rounded-xl py-2 active:bg-emerald-50 sm:h-auto web:hover:bg-emerald-50 dark:active:bg-emerald-950 dark:web:hover:bg-emerald-950"
                  onPress={resetInputNumber}
                >
                  <Icon as={RotateCcw} aria-hidden color={resetIconColor} size={20} />
                  <Text className="shrink text-center text-base font-open-sans-bold text-emerald-800 group-active:text-emerald-800 web:group-hover:text-emerald-800 dark:text-emerald-300 dark:group-active:text-emerald-300 dark:web:group-hover:text-emerald-300">
                    Reset Game
                  </Text>
                </Button>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <Modal
        visible={showInvalidNumber}
        transparent
        animationType="fade"
        supportedOrientations={['portrait', 'portrait-upside-down', 'landscape']}
        onRequestClose={dismissInvalidNumber}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: '#112a2299' }}>
          <ScrollView
            contentContainerStyle={{
              flexGrow: 1,
              alignItems: 'center',
              justifyContent: 'center',
              ...layout.contentPadding,
            }}
          >
            <View
              accessibilityViewIsModal
              className={`w-full max-w-sm gap-3 rounded-3xl border border-[#d6e5dd] bg-white ${layout.cardPaddingClass} dark:border-[#30483d] dark:bg-[#192923]`}
            >
              <Text
                accessibilityRole="header"
                className="text-xl font-open-sans-bold text-[#112a22] dark:text-[#edf9f2]"
              >
                Invalid number
              </Text>
              <Text className="leading-6 text-[#456258] dark:text-[#aac4b8]">
                Enter a whole number from 1 to 99.
              </Text>
              <Button
                className="mt-2 h-auto min-h-14 rounded-xl bg-emerald-800 py-3 active:bg-emerald-900 web:hover:bg-emerald-900 dark:bg-emerald-300 dark:active:bg-emerald-400 dark:web:hover:bg-emerald-400"
                onPress={dismissInvalidNumber}
              >
                <Icon as={Check} aria-hidden color={iconColor} size={20} />
                <Text className="shrink text-center font-open-sans-bold text-white dark:text-emerald-950">
                  Okay
                </Text>
              </Button>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </KeyboardAvoidingView>
  );
}
