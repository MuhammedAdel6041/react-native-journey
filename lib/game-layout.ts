import type { ScaledSize } from 'react-native';

export function getGameLayout({ width, height, fontScale }: ScaledSize) {
  const compact = width < 360 || height < 600;
  const readableWidth = width / fontScale;
  const roomForColumns = readableWidth >= 560;

  return {
    contentPadding: {
      paddingHorizontal: width < 360 ? 12 : 20,
      paddingVertical: compact ? 12 : 32,
    },
    panelClass: roomForColumns ? 'max-w-md sm:max-w-2xl' : 'max-w-md',
    sectionClass: [
      compact ? 'gap-4' : 'gap-7',
      roomForColumns ? 'sm:flex-row sm:items-center sm:gap-6' : '',
    ].join(' '),
    columnClass: roomForColumns ? 'w-full sm:w-auto sm:min-w-0 sm:flex-1' : 'w-full',
    badgeClass: compact ? 'h-20 w-20' : 'h-32 w-32',
    tileClass: compact ? 'h-14 w-14' : 'h-20 w-20',
    cardPaddingClass: width < 360 ? 'p-3' : 'p-5',
    stackRoundDetails: readableWidth < 300,
  };
}
