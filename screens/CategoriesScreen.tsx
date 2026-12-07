import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Beef, Croissant, Egg, Flame, Pizza, Salad, Sandwich, Soup, Sun, Utensils, Zap, type LucideIcon } from 'lucide-react-native';
import { Pressable, ScrollView, View, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { RootStackParamList } from '@/App';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { CATEGORIES } from '@/data/dummy-data';
import { THEME } from '@/lib/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Categories'>;

const categoryIcons: Partial<Record<string, LucideIcon>> = {
  c1: Pizza,
  c2: Zap,
  c3: Sandwich,
  c4: Beef,
  c5: Salad,
  c6: Flame,
  c7: Egg,
  c8: Soup,
  c9: Croissant,
  c10: Sun,
};

export default function CategoriesScreen({ navigation }: Props) {
  const { right, bottom, left } = useSafeAreaInsets();
  const iconColor = THEME[useColorScheme() === 'dark' ? 'dark' : 'light'].primary;

  return (
    <ScrollView
      automaticallyAdjustContentInsets={false}
      className="flex-1"
      style={{ marginRight: right, marginBottom: bottom, marginLeft: left }}>
      <View className="mx-auto w-full max-w-4xl px-5 pb-8 pt-4 sm:px-8 sm:pt-8">
        <View className="mb-5 rounded-3xl bg-secondary px-6 py-7 sm:px-8 sm:py-10">
          <View className="mb-2 flex-row items-center gap-2">
            <Utensils size={16} color={iconColor} accessible={false} aria-hidden />
            <Text className="font-semibold text-primary">Meal App</Text>
          </View>
          <Text
            variant="h1"
            className="text-left text-4xl leading-tight text-secondary-foreground sm:text-5xl">
            Meal Categories
          </Text>
        </View>

        <View className="-mx-2 flex-row flex-wrap">
          {CATEGORIES.map(({ id, title, color }) => {
            const Icon = categoryIcons[id] ?? Utensils;
            return (
              <View key={id} className="w-full p-2 min-[360px]:w-1/2 md:w-1/3">
                <Pressable
                  accessibilityLabel={title}
                  accessibilityRole="button"
                  onPress={() => navigation.navigate('MealsOverview', { categoryId: id })}
                  className="flex-1 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] web:hover:cursor-pointer web:motion-safe:transition-transform web:motion-safe:duration-150">
                  <Card className="min-h-24 flex-1 gap-0 rounded-2xl p-0 shadow-md shadow-black/15">
                    <CardHeader className="flex-1 flex-row items-center gap-3 px-4 py-5 sm:px-5">
                      <View
                        className="size-9 shrink-0 items-center justify-center rounded-xl bg-muted border border-border"
                        style={{ borderColor: color }}>
                        <Icon size={18} color={iconColor} accessible={false} aria-hidden />
                      </View>
                      <CardTitle aria-level={2} className="flex-1 text-lg leading-6">
                        {title}
                      </CardTitle>
                    </CardHeader>
                  </Card>
                </Pressable>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}
