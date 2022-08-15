import { DefaultTheme } from '@react-navigation/native';

export const ThemeOptions = {
  ...DefaultTheme,
  dark: false,
  background: '#FFFFFF',
  colors: {
    ...DefaultTheme.colors,
    primary: '#FF9100',
    text: '#000',
  },
};
