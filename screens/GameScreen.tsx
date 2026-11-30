import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { getGameLayout } from '@/lib/game-layout';
import { ArrowUp, ArrowDown } from 'lucide-react-native';
import { useState } from 'react';
import { AccessibilityInfo, FlatList, Platform, useColorScheme, useWindowDimensions, View } from 'react-native';

import GameOverScreen from './GameOverScreen';

function generateRandomNumber(min: number, max: number, exclude?: number): number {
  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  if (randomNumber === exclude) {
    return generateRandomNumber(min, max, exclude);
  }
  return randomNumber;
}

type GameScreenProps = {
  userNumber: number;
  onRestart: () => void;
};

export default function GameScreen({ userNumber, onRestart }: GameScreenProps) {
  const iconColor = useColorScheme() === 'dark' ? '#022c22' : '#ffffff';
  const layout = getGameLayout(useWindowDimensions());
  const [minBoundary, setMinBoundary] = useState(1);
  const [maxBoundary, setMaxBoundary] = useState(99);
  const [guesses, setGuesses] = useState(() => [generateRandomNumber(1, 99, userNumber)]);
  const currentGuess = guesses[0];
  const [message, setMessage] = useState('');

  function nextGuessHandler(direction: 'lower' | 'higher') {
    if (
      (direction === 'lower' && currentGuess < userNumber) ||
      (direction === 'higher' && currentGuess > userNumber)
    ) {
      const feedback = "Don't lie! You know that this is wrong...";
      setMessage(feedback);
      if (Platform.OS === 'ios') {
        AccessibilityInfo.announceForAccessibilityWithOptions(feedback, { queue: true });
      }
      return;
    }

    setMessage('');
    if (direction === 'lower') {
      const newMax = currentGuess - 1;
      setMaxBoundary(newMax);
      const nextGuess = generateRandomNumber(minBoundary, newMax);
      setGuesses([nextGuess, ...guesses]);
    } else {
      const newMin = currentGuess + 1;
      setMinBoundary(newMin);
      const nextGuess = generateRandomNumber(newMin, maxBoundary);
      setGuesses([nextGuess, ...guesses]);
    }
  }

  if (currentGuess === userNumber) {
    return <GameOverScreen userNumber={userNumber} roundCount={guesses.length} onRestart={onRestart} />;
  }

  return (
    <FlatList
      data={guesses}
      keyExtractor={(guess) => String(guess)}
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', ...layout.contentPadding }}
      ListHeaderComponent={
        <View className={`mx-auto w-full ${layout.panelClass}`}>
          <View className={layout.sectionClass}>
            <View className={`items-center gap-3 ${layout.columnClass}`}>
              <View className={`mb-2 ${layout.badgeClass} items-center justify-center rounded-full border border-emerald-200 bg-emerald-100/60 dark:border-emerald-900 dark:bg-emerald-950`}>
                <View className={`${layout.tileClass} -rotate-12 items-center justify-center rounded-3xl bg-emerald-800 dark:bg-emerald-300`}>
                  <Text className="text-4xl font-open-sans-bold leading-none text-white dark:text-emerald-950" allowFontScaling={false}>
                    {currentGuess}
                  </Text>
                </View>
              </View>
              <Text variant="h1" className="text-center text-[#112a22] dark:text-[#edf9f2]">
                Opponent&apos;s Guess
              </Text>
              <Text className="text-center leading-6 text-[#456258] dark:text-[#aac4b8]">
                Is your number higher or lower?
              </Text>
            </View>

            <View className={`gap-3 rounded-3xl border border-[#d6e5dd] bg-white ${layout.cardPaddingClass} dark:border-[#30483d] dark:bg-[#192923] ${layout.columnClass}`}>
              <Button
                className="h-auto min-h-14 rounded-xl bg-emerald-800 py-3 active:bg-emerald-900 sm:h-auto web:hover:bg-emerald-900 dark:bg-emerald-300 dark:active:bg-emerald-400 dark:web:hover:bg-emerald-400"
                onPress={() => nextGuessHandler('higher')}
              >
                <Icon as={ArrowUp} aria-hidden color={iconColor} size={20} />
                <Text className="shrink text-center text-base font-open-sans-bold text-white dark:text-emerald-950">
                  Higher
                </Text>
              </Button>
              <Button
                className="h-auto min-h-14 rounded-xl bg-emerald-800 py-3 active:bg-emerald-900 sm:h-auto web:hover:bg-emerald-900 dark:bg-emerald-300 dark:active:bg-emerald-400 dark:web:hover:bg-emerald-400"
                onPress={() => nextGuessHandler('lower')}
              >
                <Icon as={ArrowDown} aria-hidden color={iconColor} size={20} />
                <Text className="shrink text-center text-base font-open-sans-bold text-white dark:text-emerald-950">
                  Lower
                </Text>
              </Button>
              {message ? (
                <Text
                  accessibilityLiveRegion={Platform.OS === 'ios' ? undefined : 'polite'}
                  className="rounded-xl bg-emerald-50 px-3 py-2 text-center text-[#112a22] dark:bg-emerald-950 dark:text-[#edf9f2]"
                >
                  {message}
                </Text>
              ) : null}
            </View>
          </View>
          <Text variant="h2" className="mb-3 mt-5 text-[#112a22] dark:text-[#edf9f2]">
            Round History
          </Text>
        </View>
      }
      renderItem={({ item, index }) => (
        <View className={`mx-auto mb-2 w-full gap-1 ${layout.panelClass} ${layout.stackRoundDetails ? '' : 'flex-row justify-between'} rounded-xl border border-[#d6e5dd] bg-white px-4 py-3 dark:border-[#30483d] dark:bg-[#192923]`}>
          <Text className="shrink">Round {guesses.length - index}</Text>
          <Text className="shrink">Guess {item}</Text>
        </View>
      )}
    />
  );
}
