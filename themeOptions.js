import { DefaultTheme } from '@react-navigation/native';

export const ThemeOptions = {
  ...DefaultTheme,
  dark: false,
  background: '#ffffff',
  colors: {
    ...DefaultTheme.colors,
    primary: '#FF9100',
    text: '#000000',
  },
};
