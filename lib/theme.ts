// Keep these values in sync with the CSS tokens in global.css.
type ThemeColor =
  | 'background'
  | 'foreground'
  | 'card'
  | 'cardForeground'
  | 'popover'
  | 'popoverForeground'
  | 'primary'
  | 'primaryForeground'
  | 'secondary'
  | 'secondaryForeground'
  | 'muted'
  | 'mutedForeground'
  | 'accent'
  | 'accentForeground'
  | 'destructive'
  | 'destructiveForeground'
  | 'border'
  | 'input'
  | 'ring'
  | 'chart1'
  | 'chart2'
  | 'chart3'
  | 'chart4'
  | 'chart5';

type Theme = Record<ThemeColor, string> & { radius: number };

export const THEME = {
  light: {
    background: 'hsl(40 43% 96%)',
    foreground: 'hsl(28 26% 15%)',
    card: 'hsl(40 60% 99%)',
    cardForeground: 'hsl(28 26% 15%)',
    popover: 'hsl(40 60% 99%)',
    popoverForeground: 'hsl(28 26% 15%)',
    primary: 'hsl(89 32% 29%)',
    primaryForeground: 'hsl(48 60% 97%)',
    secondary: 'hsl(78 27% 89%)',
    secondaryForeground: 'hsl(89 37% 22%)',
    muted: 'hsl(38 31% 91%)',
    mutedForeground: 'hsl(31 15% 38%)',
    accent: 'hsl(17 60% 91%)',
    accentForeground: 'hsl(16 54% 33%)',
    destructive: 'hsl(0 84.2% 60.2%)',
    destructiveForeground: 'hsl(0 0% 9%)',
    border: 'hsl(35 25% 85%)',
    input: 'hsl(35 25% 85%)',
    ring: 'hsl(89 32% 39%)',
    radius: 10,
    chart1: 'hsl(12 76% 61%)',
    chart2: 'hsl(173 58% 39%)',
    chart3: 'hsl(197 37% 24%)',
    chart4: 'hsl(43 74% 66%)',
    chart5: 'hsl(27 87% 67%)',
  },
  dark: {
    radius: 10,
    background: 'hsl(30 19% 10%)',
    foreground: 'hsl(39 44% 94%)',
    card: 'hsl(30 17% 15%)',
    cardForeground: 'hsl(39 44% 94%)',
    popover: 'hsl(30 17% 15%)',
    popoverForeground: 'hsl(39 44% 94%)',
    primary: 'hsl(79 41% 71%)',
    primaryForeground: 'hsl(87 40% 14%)',
    secondary: 'hsl(81 23% 23%)',
    secondaryForeground: 'hsl(79 47% 85%)',
    muted: 'hsl(32 13% 20%)',
    mutedForeground: 'hsl(38 18% 70%)',
    accent: 'hsl(16 31% 26%)',
    accentForeground: 'hsl(18 70% 83%)',
    destructive: 'hsl(0 70.9% 59.4%)',
    destructiveForeground: 'hsl(0 0% 98%)',
    border: 'hsl(32 16% 26%)',
    input: 'hsl(32 16% 26%)',
    ring: 'hsl(79 41% 71%)',
    chart1: 'hsl(220 70% 50%)',
    chart2: 'hsl(160 60% 45%)',
    chart3: 'hsl(30 80% 55%)',
    chart4: 'hsl(280 65% 60%)',
    chart5: 'hsl(340 75% 55%)',
  },
} as const satisfies Record<'light' | 'dark', Theme>;
