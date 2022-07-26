import { DefaultTheme } from '@react-navigation/native';

export const ThemeOptions = {
  ...DefaultTheme,
  dark: false,
  background: '#F6F6F6',
  colors: {
    ...DefaultTheme.colors,
    primary: '#FF9100',
    text: '#000',
  },
};
