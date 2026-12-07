import { ChartNoAxesColumn, Clock, Coins, Tag } from 'lucide-react-native';
import { View, useColorScheme } from 'react-native';

import { Text } from '@/components/ui/text';
import { THEME } from '@/lib/theme';

type Props = {
  meal: {
    id: string;
    duration: number;
    complexity: string;
    affordability: string;
  };
  showId?: boolean;
};

export function MealMetadata({ meal, showId = false }: Props) {
  const color = THEME[useColorScheme() === 'dark' ? 'dark' : 'light'].mutedForeground;
  const details = [
    { Icon: Clock, label: `${meal.duration} min` },
    { Icon: ChartNoAxesColumn, label: meal.complexity },
    { Icon: Coins, label: meal.affordability },
  ];

  if (showId) {
    details.unshift({ Icon: Tag, label: `Meal ID: ${meal.id}` });
  }

  return (
    <View className="flex-row flex-wrap gap-x-3 gap-y-1">
      {details.map(({ Icon, label }) => (
        <View key={label} className="flex-row items-center gap-1">
          <Icon size={14} color={color} accessible={false} aria-hidden />
          <Text className="text-sm text-muted-foreground">{label}</Text>
        </View>
      ))}
    </View>
  );
}
