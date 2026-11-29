import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { RotateCcw } from 'lucide-react-native';
import { ScrollView, useColorScheme, View } from 'react-native';

type GameOverScreenProps = {
  userNumber: number;
  roundCount: number;
  onRestart: () => void;
};

export default function GameOverScreen({ userNumber, roundCount, onRestart }: GameOverScreenProps) {
  const iconColor = useColorScheme() === 'dark' ? '#022c22' : '#ffffff';
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View className="flex-1 justify-center px-5 py-8">
        <View className="mx-auto w-full max-w-md gap-7">
          <View className="items-center gap-3">
            <View className="mb-2 h-32 w-32 items-center justify-center rounded-full border border-emerald-200 bg-emerald-100/60 dark:border-emerald-900 dark:bg-emerald-950">
              <View className="h-20 w-20 -rotate-12 items-center justify-center rounded-3xl bg-emerald-800 dark:bg-emerald-300">
                <Text className="text-4xl font-open-sans-bold leading-none text-white dark:text-emerald-950" allowFontScaling={false}>
                  {userNumber}
                </Text>
              </View>
            </View>
            <Text variant="h1" className="text-[#112a22] dark:text-[#edf9f2]">
              Game Over
            </Text>
            <Text className="text-center leading-6 text-[#456258] dark:text-[#aac4b8]">
              The opponent guessed your number in {roundCount} rounds.
            </Text>
          </View>

          <View className="gap-3 rounded-3xl border border-[#d6e5dd] bg-white p-5 dark:border-[#30483d] dark:bg-[#192923]">
            <Button
              className="h-auto min-h-14 rounded-xl bg-emerald-800 py-3 active:bg-emerald-900 sm:h-auto web:hover:bg-emerald-900 dark:bg-emerald-300 dark:active:bg-emerald-400 dark:web:hover:bg-emerald-400"
              onPress={onRestart}
            >
              <Icon as={RotateCcw} aria-hidden color={iconColor} size={20} />
              <Text className="text-center text-base font-open-sans-bold text-white dark:text-emerald-950">
                Play Again
              </Text>
            </Button>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
