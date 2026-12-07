import type { ComponentProps } from 'react';
import { Platform, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props =
  | (Omit<ComponentProps<typeof AnimatedPressable>, 'key'> & { as: 'Pressable' })
  | (Omit<ComponentProps<typeof Animated.View>, 'key'> & { as?: 'View' });

export function NativeOnlyAnimatedView(props: Props) {
  if (Platform.OS === 'web') {
    return <>{props.children}</>;
  }

  if (props.as === 'Pressable') {
    const { as, ...pressableProps } = props;
    return <AnimatedPressable {...pressableProps} />;
  }

  const { as, ...viewProps } = props;
  return <Animated.View {...viewProps} />;
}
