import { DefaultTheme } from '@react-navigation/native';

export const ThemeOptions = {
  ...DefaultTheme,
  dark: false,
  background: '#FFFFFF',
  shadow: {
    shadowOffset: { width: 0, height: -2 },
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 5,
  },
  colors: {
    ...DefaultTheme.colors,
    primary: '#FF9100',
    primaryLight: 'rgba(255, 145, 0, 0.15)',
    text: '#000',
    background: '#FFFFFF'
  },
};
